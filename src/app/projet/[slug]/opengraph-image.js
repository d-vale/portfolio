import { projectsData } from "@/utlits/data/projectData";
import { ogCard, OG_SIZE } from "@/lib/ogCard";

// Image de partage propre à chaque projet, générée au build
export const alt = "Aperçu du projet — Daniel Vale";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  return ogCard({
    title: project.title,
    // Client affiché seulement s'il apporte une info (pas juste le nom du projet)
    kicker:
      project.client &&
      project.client.toLowerCase() !== project.title.toLowerCase() &&
      project.client.length <= 24
        ? `Projet · ${project.client} · ${project.year}`
        : `Projet · ${project.year}`,
    image: project.src,
  });
}
