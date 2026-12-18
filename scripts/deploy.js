const ftp = require("basic-ftp");
const path = require("path");
const fs = require("fs");
const os = require("os");
require("dotenv").config();

// Usage :
//   npm run deploy                     build + upload (FTPS)
//   node scripts/deploy.js --prune     upload + liste les fichiers distants obsolètes (simulation)
//   node scripts/deploy.js --prune --yes   upload + supprime réellement ces fichiers
//   FTP_INSECURE=1 node scripts/deploy.js  repli FTP en clair (déconseillé)
const args = process.argv.slice(2);
const PRUNE = args.includes("--prune");
const CONFIRM = args.includes("--yes");
const INSECURE = process.env.FTP_INSECURE === "1";

// Jamais supprimés côté serveur, même s'ils n'existent pas dans out/
// (certificats/validations, vérifications Search Console/Bing, etc.)
const PROTECTED = [
    /^\.well-known(\/|$)/,
    /^google[0-9a-f]+\.html$/,
    /^BingSiteAuth\.xml$/,
    /^\.ftpquota$/,
    /^\.user\.ini$/, // configuration PHP de l'hébergement
    /^\.infomaniak/, // page de maintenance Infomaniak
];

const outRoot = path.join(__dirname, "../out");
const buildIdFile = path.join(__dirname, "../.next/BUILD_ID");

const listFiles = (dir) =>
    fs
        .readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((e) => e.isFile() && e.name !== ".DS_Store")
        .map((e) => path.relative(dir, path.join(e.parentPath, e.name)))
        .sort();

// Le projet vit dans OneDrive, qui peut remplacer out/ en plein envoi (et renommer
// le build en « out 2 »). On envoie donc une copie figée, hors de OneDrive, après
// avoir vérifié qu'elle est complète et correspond au dernier build.
function snapshot(dest) {
    const buildId = fs.readFileSync(buildIdFile, "utf8").trim();
    const expected = listFiles(outRoot);
    fs.cpSync(outRoot, dest, { recursive: true });
    const copied = listFiles(dest);
    const complete =
        fs.existsSync(path.join(dest, "index.html")) &&
        fs.existsSync(path.join(dest, "_next/static", buildId)) &&
        copied.join("\n") === expected.join("\n");
    if (!complete) {
        throw new Error("out/ est incomplet ou ne correspond pas au dernier build (conflit OneDrive ?). Relancez npm run deploy.");
    }
}

async function deploy() {
    const { FTP_HOST, FTP_USER, FTP_PASSWORD, FTP_REMOTE_PATH } = process.env;
    if (!FTP_HOST || !FTP_USER || !FTP_PASSWORD || !FTP_REMOTE_PATH) {
        console.error("❌ Variables FTP_HOST, FTP_USER, FTP_PASSWORD et FTP_REMOTE_PATH requises dans .env");
        process.exit(1);
    }
    if (!fs.existsSync(outRoot)) {
        console.error("❌ Dossier out/ introuvable : lancez d'abord le build.");
        process.exit(1);
    }

    const client = new ftp.Client();
    client.ftp.verbose = false;
    const localRoot = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-deploy-"));

    try {
        snapshot(localRoot);
        console.log("🚀 Déploiement sur Infomaniak");
        console.log(`📡 ${FTP_HOST} → ${FTP_REMOTE_PATH} (${INSECURE ? "FTP en clair ⚠️" : "FTPS chiffré"})\n`);

        await client.access({
            host: FTP_HOST,
            user: FTP_USER,
            password: FTP_PASSWORD,
            port: 21,
            // FTPS explicite (AUTH TLS) : identifiants et fichiers chiffrés
            secure: !INSECURE,
            secureOptions: INSECURE ? undefined : { servername: FTP_HOST },
        });
        console.log("✓ Connecté\n");

        const localFiles = new Set();
        await uploadDirectory(client, localRoot, FTP_REMOTE_PATH, "", localFiles);
        console.log(`\n✅ ${localFiles.size} fichiers envoyés`);

        if (PRUNE) {
            await prune(client, FTP_REMOTE_PATH, localFiles);
        }

        console.log("🌐 Site en ligne : https://dvale.ch\n");
    } catch (err) {
        console.error("\n❌ Erreur lors du déploiement :");
        console.error(err);
        if (!INSECURE) {
            console.error("\nSi l'erreur vient de TLS, vérifiez que FTPS est actif pour ce compte dans le Manager Infomaniak.");
        }
        process.exitCode = 1;
    } finally {
        client.close();
        fs.rmSync(localRoot, { recursive: true, force: true });
    }
}

async function uploadDirectory(client, localDir, remoteDir, relDir, localFiles) {
    await client.ensureDir(remoteDir);
    for (const name of fs.readdirSync(localDir)) {
        if (name === ".DS_Store") continue;
        const localPath = path.join(localDir, name);
        const remotePath = path.posix.join(remoteDir, name);
        const rel = relDir ? `${relDir}/${name}` : name;

        if (fs.statSync(localPath).isDirectory()) {
            await uploadDirectory(client, localPath, remotePath, rel, localFiles);
        } else {
            await client.uploadFrom(localPath, remotePath);
            localFiles.add(rel);
            console.log(`   ✓ ${rel}`);
        }
    }
}

// Liste récursive des fichiers distants (chemins relatifs à la racine du site)
async function listRemote(client, remoteDir, relDir, out, dirs) {
    for (const item of await client.list(remoteDir)) {
        if (item.name === "." || item.name === "..") continue;
        const rel = relDir ? `${relDir}/${item.name}` : item.name;
        if (PROTECTED.some((re) => re.test(rel))) continue;
        if (item.isDirectory) {
            dirs.push(rel);
            await listRemote(client, path.posix.join(remoteDir, item.name), rel, out, dirs);
        } else {
            out.push(rel);
        }
    }
    return out;
}

async function prune(client, remoteRoot, localFiles) {
    console.log("\n🧹 Recherche des fichiers distants absents du build...");
    const dirs = [];
    const stale = (await listRemote(client, remoteRoot, "", [], dirs)).filter((rel) => !localFiles.has(rel));

    if (stale.length === 0) {
        console.log("   Rien à supprimer.");
        return;
    }

    stale.forEach((rel) => console.log(`   ${CONFIRM ? "🗑 " : "·"} ${rel}`));
    if (!CONFIRM) {
        console.log(`\n   ${stale.length} fichier(s) obsolète(s). Simulation uniquement :`);
        console.log("   relancez avec --prune --yes pour les supprimer.");
        return;
    }

    for (const rel of stale) {
        await client.remove(path.posix.join(remoteRoot, rel));
    }
    console.log(`\n   ${stale.length} fichier(s) supprimé(s).`);

    // Dossiers devenus vides (ex. anciennes routes), du plus profond au moins profond
    const byDepth = dirs.sort((a, b) => b.split("/").length - a.split("/").length);
    let removedDirs = 0;
    for (const rel of byDepth) {
        const remote = path.posix.join(remoteRoot, rel);
        if ((await client.list(remote)).filter((i) => i.name !== "." && i.name !== "..").length === 0) {
            await client.removeEmptyDir(remote);
            removedDirs++;
        }
    }
    if (removedDirs) console.log(`   ${removedDirs} dossier(s) vide(s) supprimé(s).`);
}

deploy();
