import { SITE_URL } from "@/utlits/data/site";

// Requis avec output: "export" : génère un fichier statique au build
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
