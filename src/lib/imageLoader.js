// Loader next/image pour l'export statique : pointe vers les variantes WebP
// générées au build par scripts/optimize-images.mjs (public/_img/...).
// Les largeurs doivent rester alignées sur images.deviceSizes + imageSizes.
const OPTIMIZABLE = /^\/images\/(.+)\.(jpe?g|png)$/i;

export default function imageLoader({ src, width }) {
  // En dev, on sert l'original : une image ajoutée pendant que `next dev`
  // tourne s'affiche tout de suite, sans attendre une régénération.
  // (?w= évite l'avertissement « loader does not implement width ».)
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  const match = OPTIMIZABLE.exec(src);
  if (!match) return src;
  return `/_img/${match[1]}-${width}.webp`;
}
