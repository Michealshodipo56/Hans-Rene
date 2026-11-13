# Hans & René — Desserts & Treats

Premium e-commerce landing page for Hans & René (gelato, cakes, pastries, loaves, treats).
Built with **Next.js (App Router)**, **Tailwind CSS v4** and **Framer Motion**.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## How the reference is reproduced

The reference artboard is **725px wide**. The page is built on that grid:

- `--spacing` is `1/16rem`, so **one Tailwind spacing unit = one reference pixel**
  (`w-357`, `px-21`, `top-143` …). Custom utilities `fs-*` (font-size) and `rad-*`
  (border-radius) use the same grid, e.g. `fs-82`, `rad-20`.
- From 640px up, the root font-size scales with the viewport (capped at a 1120px
  artboard), so the whole composition scales proportionally and stays pixel-faithful.
  Beyond 1120px, full-bleed sections (nav, hero, About card, wood floor) keep stretching.
- Below 640px the layout reflows into a mobile-first stack with real pixel sizes.

Design tokens live in `app/globals.css` (`@theme`) and mirror `hans-rene-design-tokens.json`.

## Structure

```
app/                 layout (fonts, metadata), page, global design system
components/          nav, hero, intro (+phone), promotions, menu-highlights,
                     testimonials, location, footer
components/ui/       reveal, pill-button, floating-image (parallax + crumbs)
lib/data.ts          copy, menu items, testimonials
public/images/       generated, background-removed food photography (WebP)
```

## Motion

Staggered hero entrance, pointer parallax on the food, idle floating, count-up stat,
sliding tab pill, clip-path banner reveals with scroll parallax, looping carousel,
star pop-ins, glass sticky nav. All respects `prefers-reduced-motion`.
