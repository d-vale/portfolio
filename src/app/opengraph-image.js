import { ogCard, OG_SIZE, DEFAULT_KICKER } from "@/lib/ogCard";

// Image de partage par défaut (toutes les pages sauf les projets)
export const alt = "Daniel Vale — Software Engineer en Suisse romande";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return ogCard({
    title: "Daniel Vale",
    kicker: DEFAULT_KICKER,
    image: "/images/about/profile.jpg",
    portrait: true,
    footer: "Portfolio",
  });
}
