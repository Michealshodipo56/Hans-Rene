export type HeroParticleKind = "sprinkle" | "melt" | "crumb" | "flake" | "sugar";

export type CollectionHeroConfig = {
  slug: string;
  name: string;
  word: string;
  surface: string;
  drip: string;
  particles: readonly HeroParticleKind[];
  seed: number;
  photo: { name: string; product: string; alt: string; sourceUrl: string; status: string };
  tagline: string;
  description: string;
  cta: { label: string; href: string };
};

export const gelatoHero: CollectionHeroConfig = {
  slug: "gelato-sorbet",
  name: "Gelato & Sorbet",
  word: "GELATO",
  surface: "var(--gelato)",
  drip: "var(--surface)",
  particles: ["sprinkle", "melt"],
  seed: 2010,
  photo: {
    name: "pistachio",
    product: "Pistachio",
    alt: "A scoop of real Hans & René Pistachio gelato on a waffle cone",
    sourceUrl: "https://hansandrene.com/product/pistachio/",
    status: "In stores",
  },
  tagline: "Indulge in the Sweet Life",
  description:
    "Silky, creamy, and swirled with magic, our gelato and sorbet don’t just cool cravings, they melt worries.",
  cta: {
    label: "Explore flavours on live store",
    href: "https://hansandrene.com/gelato-sorbet/",
  },
};

/** Stable server/client markup, without Math.random or a hydration-time seed. */
export function makeHeroParticles(seed: number, kinds: readonly HeroParticleKind[]) {
  let state = seed >>> 0;
  const random = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  return Array.from({ length: 48 }, (_, index) => {
    // Concentrate decoration beside the product, above the supporting copy.
    const side = index % 2;
    const x = side ? 72 + random() * 22 : 6 + random() * 22;
    return {
      id: index,
      x: Math.round(x * 100) / 100,
      y: Math.round((18 + random() * 28) * 100) / 100,
      rotation: Math.round(random() * 320),
      size: Math.round(8 + random() * 12),
      kind: kinds[index % kinds.length],
      front: index % 4 === 0,
      colour: index % 5,
      delay: (index % 6) * 60,
    };
  });
}

export const collectionHeroImageSizes = "(max-width: 767px) min(70vw, 280px), (max-width: 1100px) 320px, 360px";
