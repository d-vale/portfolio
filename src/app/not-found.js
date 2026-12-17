import TransitionLink from "@/components/motion/TransitionLink";

export const metadata = {
  title: "Page introuvable — Daniel Vale",
  // Next ajoute déjà noindex ; pas de canonical vers « /_not-found/ »
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="innerpage-single-area">
      <div className="container">
        <div className="container-inner">
          <div className="section-title text-center">
            <p>Erreur 404</p>
            <h1>Cette page n'existe pas (ou plus)</h1>
            <p>
              Le lien est peut-être cassé ou la page a été déplacée. Voici
              quelques pistes pour retrouver votre chemin.
            </p>
          </div>
          <div className="hero-btns d-flex flex-wrap justify-content-center gap-3">
            <TransitionLink href="/" label="Accueil" className="theme-btn">
              Retour à l'accueil
            </TransitionLink>
            <TransitionLink href="/works/" label="Projets" className="theme-btn">
              Voir les projets
            </TransitionLink>
            <TransitionLink href="/contact/" label="Contact" className="theme-btn">
              Me contacter
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
