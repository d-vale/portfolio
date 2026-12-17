// Génère pour chaque image de public/images une variante WebP par largeur
// (public/_img/<chemin>-<largeur>.webp), utilisée par src/lib/imageLoader.js.
//
// Incrémental : un manifeste (node_modules/.cache/optimize-images.json) garde la taille et la
// date de chaque source. Une image est régénérée dès que l'une des deux change
// (même si le nouveau fichier est plus ancien), ou qu'une de ses variantes manque.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";
import { deviceSizes, imageSizes } from "./image-widths.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "public/images");
const OUT = path.join(ROOT, "public/_img");
// Hors de public/ pour ne pas être publié
const MANIFEST = path.join(ROOT, "node_modules/.cache/optimize-images.json");
const WIDTHS = [...new Set([...imageSizes, ...deviceSizes])].sort((a, b) => a - b);
const QUALITY = 75;
// Changer cette valeur force la régénération de tout (ex. nouveaux réglages)
const SETTINGS = `webp-q${QUALITY}-${WIDTHS.join(",")}`;

function walk(dir, filter) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p, filter) : filter(e.name) ? [p] : [];
  });
}

const started = performance.now();
const sources = walk(SRC, (n) => /\.(jpe?g|png)$/i.test(n));
const jobs = sources.map((file) => {
  const rel = path.relative(SRC, file);
  const base = rel.replace(/\.(jpe?g|png)$/i, "");
  return { file, rel, outputs: WIDTHS.map((w) => path.join(OUT, `${base}-${w}.webp`)) };
});
const expected = new Set(jobs.flatMap((j) => j.outputs));

let manifest = {};
try {
  const saved = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  if (saved.settings === SETTINGS) manifest = saved.files ?? {};
} catch {}

// 1. Supprime d'abord les variantes orphelines (source supprimée ou renommée,
//    y compris un simple changement de casse) : la comparaison est exacte, et
//    le faire avant la génération évite qu'un ancien nom en casse différente
//    « occupe » le nouveau sur un disque insensible à la casse (macOS).
let removed = 0;
for (const f of walk(OUT, (n) => n.endsWith(".webp") || n.endsWith(".tmp"))) {
  if (!expected.has(f)) {
    fs.rmSync(f);
    removed++;
  }
}
// …puis les dossiers devenus vides (les plus profonds d'abord)
function pruneEmptyDirs(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(dir, e.name);
    pruneEmptyDirs(p);
    if (fs.readdirSync(p).length === 0) fs.rmdirSync(p);
  }
}
if (fs.existsSync(OUT)) pruneEmptyDirs(OUT);

// 2. Génère ce qui a changé. Écriture dans un .tmp puis renommage : une
//    interruption ne laisse jamais une variante tronquée sous son vrai nom.
const nextManifest = {};
let generated = 0;

async function processImage({ file, rel, outputs }) {
  const { size, mtimeMs } = fs.statSync(file);
  const stamp = `${size}:${Math.round(mtimeMs)}`;
  const upToDate = manifest[rel] === stamp && outputs.every((o) => fs.existsSync(o));
  if (!upToDate) {
    const input = await fs.promises.readFile(file);
    for (const [i, width] of WIDTHS.entries()) {
      const out = outputs[i];
      const tmp = `${out}.${process.pid}.tmp`;
      fs.mkdirSync(path.dirname(out), { recursive: true });
      // withoutEnlargement : une source plus petite que la largeur demandée
      // est réencodée à sa taille d'origine (le fichier existe toujours).
      await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 5 })
        .toFile(tmp);
      fs.renameSync(tmp, out);
      generated++;
    }
  }
  nextManifest[rel] = stamp;
}

const queue = [...jobs];
await Promise.all(
  Array.from({ length: Math.max(2, os.availableParallelism() - 1) }, async () => {
    while (queue.length) await processImage(queue.shift());
  })
);

// Le manifeste n'est écrit qu'une fois tout réussi : après un plantage,
// la prochaine exécution reprend les images concernées.
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify({ settings: SETTINGS, files: nextManifest }, null, 1));

console.log(
  `🖼  Images : ${sources.length} sources, ${generated} variante(s) générée(s), ` +
    `${removed} obsolète(s) supprimée(s) en ${((performance.now() - started) / 1000).toFixed(1)} s`
);
