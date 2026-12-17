import { ImageResponse } from "next/og";

// Icône d'écran d'accueil iOS (le favicon.ico reste l'icône des onglets)
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#ba0000",
          color: "#fff",
          fontSize: 92,
          letterSpacing: "-0.06em",
        }}
      >
        DV
      </div>
    ),
    size
  );
}
