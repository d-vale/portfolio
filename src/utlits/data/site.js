// Source unique pour l'identité du site : URL, nom, rôle, réseaux.
// Utilisée par les métadonnées, le JSON-LD, le sitemap et les images de partage.

// URL publique du site (sans www, sans slash final)
export const SITE_URL = "https://dvale.ch";

export const SITE_NAME = "Daniel Vale";
export const JOB_TITLE = "Software Engineer";
export const REGION = "Suisse romande";

// Titre et description par défaut (accueil, et repli pour les autres pages)
export const DEFAULT_TITLE = `${SITE_NAME} — ${JOB_TITLE} en ${REGION}`;
export const DEFAULT_DESCRIPTION =
  "Daniel Vale, Software Engineer en Suisse romande. Développement d'applications web, UI/UX et projets digitaux : découvrez mes réalisations, mon parcours et mon CV.";

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/danielvale050403/",
  github: "https://github.com/d-vale",
};

// Identifiant du site dans Umami Cloud (Réglages > Sites web > Modifier).
// Vide : aucun script de statistiques n'est chargé.
export const UMAMI_WEBSITE_ID = "95e83a7e-02e1-49b0-98b1-d0f974493ae6";

// Image de partage par défaut (app/opengraph-image.js). Une page qui définit
// son propre `openGraph` perd celle du layout : on la remet explicitement.
// (Une image passée par la config prime sur les fichiers opengraph-image :
// les projets passent donc la leur via `ogImage`.)
const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: DEFAULT_TITLE,
};

/**
 * Métadonnées d'une page. Next fusionne les métadonnées de façon superficielle :
 * un `openGraph` défini dans une page remplace entièrement celui du layout,
 * d'où ce helper qui reconstruit tout le bloc à chaque fois.
 *
 * @param {object} o
 * @param {string} o.title       titre court (le layout ajoute « — Daniel Vale »)
 * @param {string} o.description description (~155 caractères max)
 * @param {string} o.path        chemin avec slash final, ex. "/about/"
 * @param {string} [o.ogType]    "website" (défaut) ou "article"
 * @param {object} [o.ogImage]   image de partage propre à la page
 */
export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      locale: "fr_CH",
      siteName: SITE_NAME,
      url: path,
      title: `${title} — ${SITE_NAME}`,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${SITE_NAME}`,
      description,
      images: [ogImage.url],
    },
  };
}

/** Coupe un texte à ~max caractères sur une fin de mot, avec « … ». */
export function excerpt(text, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** Sérialise du JSON-LD sans risque d'injection HTML (cf. doc Next). */
export function jsonLd(data) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
