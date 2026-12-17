import TransitionLink from "@/components/motion/TransitionLink";
import { pageMetadata } from "@/utlits/data/site";

export const metadata = pageMetadata({
  title: "Confidentialité",
  description:
    "Comment dvale.ch traite vos données : statistiques de visite sans cookies, formulaire de contact, hébergement en Suisse et vos droits selon la nLPD.",
  path: "/confidentialite/",
});

export default function Confidentialite() {
  return (
    <section className="innerpage-single-area">
      <div className="container">
        <div className="container-inner legal-content">
          <div className="section-title">
            <p>Données personnelles</p>
            <h1>Confidentialité</h1>
          </div>

          <p>
            Ce site est un portfolio personnel. Il collecte le moins de données
            possible, n&apos;utilise aucun cookie et ne contient aucune publicité.
            Il garde seulement deux préférences techniques dans votre navigateur
            (stockage local) : le thème clair ou sombre choisi, et le fait que
            l&apos;animation d&apos;ouverture a déjà été vue pendant la visite.
            Elles ne quittent jamais votre appareil.
            Cette page explique ce qui est collecté, pourquoi, et comment exercer
            vos droits selon la loi fédérale sur la protection des données (nLPD).
          </p>

          <h2>Responsable</h2>
          <p>
            Daniel Vale, Suisse. Pour toute question sur vos données, passez par
            la <TransitionLink href="/contact/" label="Contact">page de contact</TransitionLink>.
          </p>

          <h2>Statistiques de visite</h2>
          <p>
            Pour savoir quelles pages sont consultées, le site utilise{" "}
            <a href="https://umami.is" target="_blank" rel="noopener noreferrer">Umami</a>,
            un outil de mesure d&apos;audience respectueux de la vie privée. Il ne
            dépose aucun cookie et ne vous suit pas d&apos;un site à l&apos;autre.
            Votre adresse IP sert seulement, au moment de la visite, à déduire le
            pays : elle n&apos;est pas enregistrée dans les statistiques. Seules des
            données agrégées sont conservées : pages vues, site de provenance,
            pays, type d&apos;appareil et de navigateur, ainsi que quelques actions
            (par exemple le téléchargement du CV). Le service est fourni par
            Umami Software, Inc. (États-Unis) ; ses sous-traitants techniques
            peuvent traiter des données aux États-Unis. Si votre navigateur
            envoie le signal « Do Not Track » ou « Global Privacy Control », le
            script de statistiques n&apos;est pas chargé du tout.
          </p>

          <h2>Formulaire de contact</h2>
          <p>
            Les messages envoyés via le formulaire transitent par{" "}
            <a href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Formspree</a>{" "}
            (États-Unis), qui me les transmet par e-mail et en conserve une copie
            dans mon compte. Formspree reçoit aussi, comme tout service web, votre
            adresse IP et le type de navigateur. Votre nom, votre adresse e-mail et
            votre message servent uniquement à vous répondre : ils ne sont ni
            revendus, ni utilisés pour de la prospection.
          </p>

          <h2>Hébergement</h2>
          <p>
            Le site est hébergé en Suisse par Infomaniak Network SA (Genève).
            Comme tout serveur web, l&apos;hébergeur enregistre des journaux
            techniques (adresse IP, date, page demandée) pour assurer la sécurité
            du service ; ils sont conservés pour une durée limitée. Les polices
            de caractères sont servies par le site lui-même : aucune requête
            n&apos;est faite à Google.
          </p>

          <h2>Liens externes</h2>
          <p>
            Les liens vers LinkedIn, GitHub, Figma, YouTube ou d&apos;autres sites
            vous font quitter dvale.ch : leurs propres règles de confidentialité
            s&apos;appliquent alors.
          </p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander à consulter, corriger ou supprimer les données
            vous concernant (par exemple un message envoyé via le formulaire, que
            je supprime alors de ma messagerie et de Formspree) en me contactant. Vous pouvez aussi vous adresser au Préposé fédéral à la
            protection des données et à la transparence (PFPDT).
          </p>

          <p className="legal-updated">Dernière mise à jour : décembre 2026</p>
        </div>
      </div>
    </section>
  );
}
