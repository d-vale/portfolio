// Carte de partage 1200×630 (Open Graph / LinkedIn / X) générée au build.
// Utilisée par app/opengraph-image.js et app/projet/[slug]/opengraph-image.js.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { ImageResponse } from "next/og";
import { SITE_NAME, JOB_TITLE, REGION } from "@/utlits/data/site";

export const OG_SIZE = { width: 1200, height: 630 };
const RED = "#ba0000";
const BG = "#09090b";

/** Image de public/ recadrée et réencodée en JPEG, sous forme de data URL. */
async function photo(publicPath, width, height, position = "centre") {
  const file = path.join(process.cwd(), "public", publicPath);
  const buf = await sharp(await fs.readFile(file))
    .rotate()
    .resize(width, height, { fit: "cover", position })
    .jpeg({ quality: 82 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

/**
 * @param {object} o
 * @param {string} o.title     grand titre
 * @param {string} o.kicker    petite ligne au-dessus du titre
 * @param {string} o.image     chemin d'une image de public/ (ex. /images/...)
 * @param {boolean} [o.portrait] cadrage portrait (photo de profil)
 * @param {string} [o.footer]  ligne du bas à gauche
 */
export async function ogCard({
  title,
  kicker,
  image,
  portrait = false,
  footer = `${SITE_NAME} · ${JOB_TITLE}`,
}) {
  const imgW = portrait ? 420 : 560;
  const src = await photo(image, imgW, OG_SIZE.height, portrait ? "north" : "centre");

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: BG, color: "#fff" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "64px 56px 56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#9f9f9f" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: RED, marginRight: 16 }} />
            {kicker}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 28 ? 64 : 80,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#9f9f9f" }}>
            <span>{footer}</span>
            <span style={{ color: "#fff" }}>dvale.ch</span>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={imgW} height={OG_SIZE.height} alt="" />
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 6, background: RED }} />
        </div>
      </div>
    ),
    OG_SIZE
  );
}

export const DEFAULT_KICKER = `${JOB_TITLE} · ${REGION}`;
