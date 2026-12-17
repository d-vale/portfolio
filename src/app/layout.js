import "./global.css";
import { Poppins } from "next/font/google";
import {
  SITE_URL,
  SITE_NAME,
  JOB_TITLE,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  SOCIALS,
  UMAMI_WEBSITE_ID,
  jsonLd,
} from "@/utlits/data/site";
import Preloader from "@/components/ui/preloader";
import Header from "@/components/sections/header";
import CallToAction from "@/components/sections/callToAction";
import Footer from "@/components/sections/footer";
import MotionProvider from "@/components/motion/MotionProvider";
import PageTransition from "@/components/motion/PageTransition";
import Ambient from "@/components/motion/Ambient";
import ScrollProgress from "@/components/motion/ScrollProgress";

// Auto-hébergée au build (aucune requête vers Google côté visiteur)
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  // Le modèle s'applique aux pages enfants ; l'accueil garde le titre par défaut
  title: { template: `%s — ${SITE_NAME}`, default: DEFAULT_TITLE },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  // './' : résolu par rapport à chaque page -> canonical propre à chaque URL
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "fr_CH",
    siteName: SITE_NAME,
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  // Évite que Safari iOS transforme des nombres en liens d'appel
  formatDetection: { telephone: false },
};

export const viewport = {
  themeColor: "#09090b",
};

// Données structurées : qui est Daniel Vale (Google, LinkedIn, assistants IA)
const PERSON_ID = `${SITE_URL}/#person`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/_img/about/profile-960.webp`,
      jobTitle: JOB_TITLE,
      worksFor: { "@type": "Organization", name: "Bobst Régie Immobilière SA" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "HEIG-VD" },
        { "@type": "EducationalOrganization", name: "Centre professionnel du Nord vaudois" },
      ],
      address: { "@type": "PostalAddress", addressRegion: "Vaud", addressCountry: "CH" },
      sameAs: [SOCIALS.linkedin, SOCIALS.github],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "fr-CH",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

// Charge Umami sauf si le visiteur a demandé à ne pas être suivi
const umamiLoader = `(function(){var n=navigator;if(n.doNotTrack==="1"||window.doNotTrack==="1"||n.globalPrivacyControl)return;var s=document.createElement("script");s.defer=true;s.src="https://cloud.umami.is/script.js";s.setAttribute("data-website-id",${JSON.stringify(UMAMI_WEBSITE_ID)});s.setAttribute("data-domains","dvale.ch");document.head.appendChild(s);})();`;

// Pose le thème avant le premier rendu pour éviter le flash sombre → clair
const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
        {UMAMI_WEBSITE_ID && (
          // Statistiques sans cookies (Umami Cloud). Avec « Do Not Track » ou
          // « Global Privacy Control », le script n'est même pas chargé.
          <script dangerouslySetInnerHTML={{ __html: umamiLoader }} />
        )}
        <noscript>
          <style>{`.pl{display:none!important}`}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Aller au contenu
        </a>
        <MotionProvider>
          <Ambient />
          <ScrollProgress />
          <Preloader />
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <CallToAction />
          <Footer />
          <PageTransition />
        </MotionProvider>
      </body>
    </html>
  );
}
