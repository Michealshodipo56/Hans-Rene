# Hans & René — A Little Sunshine, Served

Stage 3 of the approved landing-page rebuild. Next.js App Router, TypeScript, Tailwind CSS, GSAP/ScrollTrigger, Motion and Radix Dialog. Dependencies are pinned in package.json and package-lock.json.

## Run locally

```sh
npm ci
npm run dev
```

Development preview: http://localhost:3000. For a production preview, run `npm run build` followed by `npm run start`. `npm run typecheck` runs the TypeScript check separately.

## Current scope

- Responsive header and keyboard-accessible mobile navigation.
- Complete hero with verified brand logo, three authentic product photographs, current price snapshot and real product links.
- One shared yellow disc moving from the hero to the collection introduction with native scrolling.
- Collection introduction with five working links; full interactive product explorer comes in Stage 4.
- Footer, back-to-top control, skip link and styled loading, error and not-found states.
- Reduced-motion CSS and JavaScript handling.

The landing page now also includes featured desserts, the founder story, celebrations and an interactive Lagos/Abuja outlet finder. The full product-preview explorer is still pending Stage 4. Separate pages remain outside this landing-page scope. This is a local review build, not a live storefront. Shopping and enquiry links use the official services. There is no local checkout or purchase simulation. Preview metadata deliberately includes noindex/nofollow.

## Structure

- `src/app/globals.css`: palette, layout, type, spacing, responsive rules and CSS motion vocabulary.
- `src/lib/design.ts`: collection metadata, store URL and JavaScript motion tokens.
- `src/components/sun-journey.tsx`: GSAP shared-disc animation; loaded on first scroll.
- `src/components/mobile-menu.tsx`: Radix focus management and Motion transitions; loaded on first open.
- `src/fonts/`: self-hosted Latin font subsets and retained OFL licences. Fraunces is instanced to optical size 72 and weights 500–600.
- `public/images/`: responsive AVIF/WebP derivatives and the original brand logo.
- `DIRECTION_NOTE.md`: approved design direction and user amendments.
- `ASSET_SOURCES.md`: asset provenance and snapshot details.
- `artifacts/`: screenshots and performance evidence.

## Content updates

Prices currently come from the public WooCommerce Store API snapshot taken 16 November 2026. Featured products and outlet data are typed in `src/data/landing-content.ts`. The official store is authoritative for final price and availability. Never infer delivery eligibility or allergen claims from product names.

## Review stages

Stage 3 stops for visual review. Next: the interactive collection explorer, then full accessibility, responsive and performance hardening. Preserve the five collection colours and shared-disc motif throughout.
