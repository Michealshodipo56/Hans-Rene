<div align="center">
  <a href="https://hans-rene.vercel.app/"><img src="public/social-preview.jpg" alt="Hans &amp; René project preview" width="900"></a>

# Hans & René

**A little sunshine. A lot of sweetness.**

[![Open live site](https://img.shields.io/badge/Open%20live%20site-E7AE36?style=for-the-badge&logo=vercel&logoColor=121212)](https://hans-rene.vercel.app/)

</div>

Hans & René dessert catalogue and brand website for exploring gelato, cakes, pastries and sweet treats.

## At a glance

| Explore | What it does |
| --- | --- |
| **Discover** | Explore gelato, cakes, pastries and other treats through the collection pages. |
| **Compare** | Browse individual products and see available ordering options. |
| **Build** | Next.js App Router with custom GSAP collection visuals. |

Landing-page implementation through Stage 5, plus the first collection hero review. Next.js App Router, TypeScript, Tailwind CSS, GSAP/ScrollTrigger, Motion and Radix Dialog. Dependencies are pinned in package.json and package-lock.json.

## Run locally

```sh
npm ci
npm run dev
```

Development preview: http://localhost:3000. For a production preview, run `npm run build` followed by `npm run start`. `npm run typecheck` runs the TypeScript check separately; `npm test` runs the explorer regression tests.

## Current scope

Collection pages are now in staged development. `/gelato-sorbet` contains the shared hero engine and the Gelato hero only, with an explicitly labelled real-photo placeholder pending a suitable cutout. See `COLLECTION_HERO_REVIEW.md` for the current preview, screenshots, measured results and review gate. `data/products.json` records 118 real products across six collections; it is not a live inventory integration. The collection catalogue and other five routes are not yet built.

Latest design revision: the opening now leads with a four-photo dessert spread on desktop and mobile, followed by an eight-product shop showcase with real alternate-image reveals, prices and seven category links. The tasting counter follows the showcase. Hero pricing and the former sparse featured-product composition have been removed. See `FOOD_DESIGN_REVIEW.md` for the current evidence; older stage screenshots and measurements document earlier versions.

- Responsive header and keyboard-accessible mobile navigation.
- Food-led hero with the verified brand logo and four authentic dessert photographs on desktop and mobile; pricing begins in the product showcase.
- One shared yellow disc moving from the hero to the first product showcase with native scrolling.
- Interactive five-collection tasting counter: 12 real products, Sorbet/Cupcake filters, remembered selections, keyboard tabs, previous/next, image failure/retry and accessible preview dialogs. Gelato collection navigation opens the local page; unfinished collection and product-purchase links lead to the official store.
- Footer, back-to-top control, skip link and styled loading, error and not-found states.
- Reduced-motion CSS and JavaScript handling.

The landing page also includes featured desserts, the founder story, celebrations and an interactive Lagos/Abuja outlet finder. Content, interactions and hardening changes are implemented. See `FINAL_REVIEW.md` for its passed checks and remaining performance/accessibility limitations. This is a local review build, not a live storefront. Shopping and enquiry links use the official services. There is no local checkout or purchase simulation. Preview metadata deliberately includes noindex/nofollow.

## Structure

- `src/app/globals.css`: palette, layout, type, spacing, responsive rules and CSS motion vocabulary.
- `src/lib/design.ts`: collection metadata, store URL and JavaScript motion tokens.
- `src/components/sun-journey.tsx`: GSAP shared-disc animation; loaded on first scroll.
- `src/components/mobile-menu.tsx`: Radix focus management and Motion transitions; loaded on first open.
- `src/components/collection-explorer.tsx`: collection controls; CSS transitions reuse the shared motion tokens without loading Motion during the hero paint.
- `src/components/explorer-preview.tsx`: Radix product dialog, loaded on first request.
- `src/data/explorer-catalogue.ts`: typed, dated catalogue snapshot and product destinations.
- `src/lib/explorer-state.ts`: deterministic selection/filter state; tested by `tests/explorer.test.ts`.
- `src/fonts/`: self-hosted Latin font subsets and retained OFL licences. Fraunces is instanced to optical size 72 and weights 500–600.
- `public/images/`: responsive AVIF/WebP derivatives and the original brand logo.
- `DIRECTION_NOTE.md`: approved design direction and user amendments.
- `ASSET_SOURCES.md`: asset provenance and snapshot details.
- `artifacts/`: screenshots and performance evidence.

## Content updates

Prices currently come from the public WooCommerce Store API snapshot taken 16 November 2026. Featured products and outlet data are typed in `src/data/landing-content.ts`. The official store is authoritative for final price and availability. Never infer delivery eligibility or allergen claims from product names.

## Review stages

The landing page is ready for final visual review. Mobile LCP remains above target and INP has not been measured. A manual screen-reader session and physical-device checks remain advisable before release. See `FINAL_REVIEW.md` for actual results. Publication has not been performed.
