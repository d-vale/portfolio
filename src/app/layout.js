import "./global.css";
import { Poppins } from "next/font/google";
import { SITE_URL } from "@/utlits/data/site";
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
  title: "Daniel Vale",
  description: "Portfolio de Daniel Vale",
  // './' : résolu par rapport à chaque page -> canonical propre à chaque URL
  alternates: { canonical: "./" },
};

// Pose le thème avant le premier rendu pour éviter le flash sombre → clair
const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
