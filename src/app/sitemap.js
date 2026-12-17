import { SITE_URL } from "@/utlits/data/site";
import { projectsData } from "@/utlits/data/projectData";

// Requis avec output: "export" : génère un fichier statique au build
export const dynamic = "force-static";

// URL avec slash final : cohérent avec trailingSlash: true et les canonicals
export default function sitemap() {
  const pages = ["/", "/about/", "/works/", "/contact/", "/confidentialite/"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const projects = projectsData.map((project) => ({
    url: `${SITE_URL}/projet/${project.slug}/`,
  }));

  return [...pages, ...projects];
}
