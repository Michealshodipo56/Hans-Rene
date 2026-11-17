export const motionTokens = {
  duration: { micro: 0.18, base: 0.48, slow: 0.9 },
  ease: {
    out: [0.16, 1, 0.3, 1],
    inOut: [0.65, 0, 0.35, 1],
    snap: [0.34, 1.56, 0.64, 1],
  },
  stagger: 0.06,
} as const;

export const collections = [
  {
    name: "Gelato",
    note: "A scoop of the good life",
    color: "var(--gelato)",
    href: "gelato-sorbet/",
  },
  {
    name: "Cakes",
    note: "Make a little occasion",
    color: "var(--cakes)",
    href: "cakes/",
  },
  {
    name: "Pastries",
    note: "Golden, flaky happiness",
    color: "var(--pastries)",
    href: "pastries/",
  },
  {
    name: "Loaves",
    note: "Comfort, by the slice",
    color: "var(--loaves)",
    href: "loaves/",
  },
  {
    name: "Treats",
    note: "Little things. Big smiles.",
    color: "var(--treats)",
    href: "treats/",
  },
] as const;

export const store = "https://hansandrene.com/";
export function collectionHref(path: string) {
  const slug = path.replace(/\/$/, "");
  return ["gelato-sorbet", "cakes", "cupcakes", "pastries", "loaves", "treats"].includes(slug) ? `/${slug}` : store + path;
}
export const shopCategories = [
  { name: "Gelato", href: "gelato-sorbet/" },
  { name: "Sorbet", href: "gelato-sorbet/" },
  { name: "Cakes", href: "cakes/" },
  { name: "Cupcakes", href: "cupcakes/" },
  { name: "Pastries", href: "pastries/" },
  { name: "Loaves", href: "loaves/" },
  { name: "Treats", href: "treats/" },
] as const;
