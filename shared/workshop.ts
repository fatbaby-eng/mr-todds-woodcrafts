export const shippingCents = 895;
export const collections = ["Spatulas", "Spreaders", "Salt pigs", "Cutting boards"] as const;

// Keep the existing database categories and original portfolio records intact.
export function collectionFor(product: {name: string; category: string}) {
  if (product.category === "KNIFE" || /\bspreaders?\b/i.test(product.name)) return collections[1];
  if (/\bspatulas?\b/i.test(product.name)) return collections[0];
  if (/\bsalt[ -]pigs?\b/i.test(product.name)) return collections[2];
  if (/\bcutting[ -]boards?\b/i.test(product.name) || product.name === "Apricot Apple Board") return collections[3];
  return null;
}
