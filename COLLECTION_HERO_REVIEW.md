# Collection pages — Gelato hero review

**16 November 2026 · Stage 4, step 2 · Ready for visual review**

Preview: [Gelato & Sorbet](http://localhost:3002/gelato-sorbet). This checkpoint adds the shared hero engine and Gelato hero only. The collection intro, spotlight, catalogue, quick view, six-way switcher, route transitions and remaining five collection pages follow their separate review gates.

## Built

The existing centred-logo header and shared footer frame a Pistachio-surface composition with a fully readable decorative **GELATO** word, separate semantic heading, central authentic product photograph, back/front SVG sprinkles and melt droplets, supporting real homepage copy, an explicitly external collection action and a working link to the landing-page store locator. No prices appear in the hero. All Gelato/Sorbet collection entry points now reach the local preview: header, mobile menu, hero photograph, shop-by-category list and explorer Browse action. Unfinished collections and explicitly labelled live-store purchasing actions retain their official destinations.

`src/lib/collection-hero.ts` holds the typed configuration and seeded particle generator. `collection-hero.tsx` renders the shared layer stack; photography/error handling and pointer/scroll orchestration are small client islands. The full 118-product snapshot is not sent to this route. The engine accepts collection names, words, surface/drip colours, particle kinds, seed, real-photo metadata, availability label, copy and CTA. Further art-direction configuration will be added as the remaining collections are reviewed.

The surface-to-Vanilla SVG edge connects the hero to the following surface; two subtle drops run on long, offset loops. Decorative SVG shapes are hidden from accessibility APIs and ignore pointer input. The word is also hidden from accessibility APIs; the visible collection `<h1>` supplies the accessible heading.

## Motion as implemented

Existing 180 / 480 / 900ms tokens and soft, organic easing remain in use. The decorative word has a masked line entrance. Desktop photography settles from 1.035 scale and 12px rise; the image stays opaque. **Mobile photography paints without an entrance transform** to protect first paint. Particles use a fade/rise with six 60ms stagger groups, capped at 300ms. Drip extension finishes the entrance. Heading, copy and CTA are visible immediately.

Fine-pointer depth uses separate wrappers capped at 4px / 8px / 14px. ScrollTrigger is imported on first scroll and owns separate scroll wrappers, with at most 5% drift and no pinning. CSS owns the independent hover/tap/keyboard wobble, at most 1.018 scale and 1.5° rotation. The CTA arrow has a 2px response. SVG group scaling uses local transform origins so drops do not jump sideways. No path morphing, video, Three.js, Lenis or custom cursor was added.

Particles have no ambient loop. The two drops pause off-screen and in hidden tabs. Reduced motion removes entrance animation, wobble movement, pointer and scroll parallax and the drops; the photograph button retains static outline feedback. Timelines, media listeners, observers, animation frames and timeout handlers are cleaned up.

## Real photography and placeholder

The displayed Pistachio photograph is the actual Hans & René 800×800 JPEG documented in the source snapshot. It retains its original background and product appearance. The visible label reads **“Hero photography placeholder — high-resolution cutout required.”** It is capped at 360 CSS px on desktop and 280px on mobile, with no enlargement of the source image.

AVIF/WebP variants reuse existing 400/640/800px derivatives. New PNG fallback derivatives are 400px (58,013 bytes) and 640px (135,150 bytes), without enlargement. The hero uses React DOM's supported responsive preload API during server rendering, verified to produce one Pistachio preload declaration. The landing hero preload is scoped to the homepage instead of loading globally on collection routes. Lighthouse observed one hero-image request, not duplicate AVIF/WebP/PNG downloads.

Still required: a genuine transparent product cutout of at least 1600px on the long side, consistent with the five other collection assets. No AI photography, background reconstruction or upscaling was used. The original reference image is still absent; this implementation follows the approved written direction.

## Verification and actual results

- `npm run build`: passed on the final implementation; `/`, `/_not-found` and `/gelato-sorbet` statically generated. TypeScript passed as part of the build; the separate type check also passed earlier in this checkpoint.
- `npm test`: all eight existing explorer regression tests passed. These cover the landing explorer, not the new hero's visual design.
- Development server ran on port 3003; the final production preview runs on port 3002. Both served the Gelato page. The auxiliary dev server was stopped after verification; production remains available for review.
- All seven requested width targets were sampled for overflow, heading count, loaded photography, particle count, photo/copy separation and caption/drip separation. The browser retained its existing 67% zoom, producing actual CSS viewports **359, 389, 768, 1023, 1280, 1440 and 1919px** for targets 360, 390, 768, 1024, 1280, 1440 and 1920. Rounding is at most 1px. All layout checks passed. Desktop/mobile screenshots were visually inspected; physical-device testing was not performed.
- Confirmed 24 visible particles on mobile and 48 on desktop; one logical `<h1>`; no horizontal overflow or overlapping copy/caption at sampled widths.
- Manually exercised skip link → main focus, visible keyboard focus, Space activation of the photograph, touch-style click feedback, mobile menu open/Escape/focus return, and back-to-top/focus return. Fine-pointer normalization was observed within its bounds. Off-screen inspection showed both drops paused and `data-running="false"`.
- A Chrome reduced-motion Lighthouse custom audit passed: preference active, native scroll behavior `auto`, zero running animations, photograph loaded and opaque, scroll/photo wrappers static and ambient motion disabled. Static particle rotations were intentionally allowed; they are layout, not movement.
- Final standard mobile Lighthouse run: **Performance 80, Accessibility 100, Best Practices 100, SEO 63; FCP 1.0s, hero-image LCP 3.2s, TBT 500ms, CLS 0, total transfer 266 KiB**. Earlier runs ranged from 80–86 performance and 3.0–3.2s LCP; use the final saved report rather than selecting the best run. The LCP element was the real Pistachio image. Console-error audit passed. SEO reflects intentional preview `noindex/nofollow`.
- Measured transfer breakdown: JavaScript approximately **140.6 KiB**, fonts **65.2 KiB**, CSS **16.2 KiB**, document **9.3 KiB**, images **34.2 KiB**. The responsive hero request was **26,156 bytes including transfer overhead**, well below 200 KB. All first-view transfer sub-budgets and the 500 KiB total budget are met. **The LCP target below 2.5s is not yet met. INP was not measured.**

Evidence: [desktop screenshot](/home/dell/projects/Hans-Rene/artifacts/gelato-hero-desktop-review.jpg), [mobile screenshot](/home/dell/projects/Hans-Rene/artifacts/gelato-hero-mobile-review.jpg), [responsive observations](/home/dell/projects/Hans-Rene/artifacts/gelato-hero-responsive.json), [final mobile Lighthouse](/home/dell/projects/Hans-Rene/artifacts/lighthouse-gelato-hero-final-mobile.json), [reduced-motion audit](/home/dell/projects/Hans-Rene/artifacts/lighthouse-gelato-hero-reduced-motion.json). Screenshot crops remove capture padding and the existing footer, without altering the depicted UI. No supported screen-recording tool was exposed, so no video was recorded.

## Next, in order

1. Review the Gelato composition, then build its real intro, featured product, filter/sort catalogue, quick view and collection navigation at the next gate.
2. Replace the labelled photo slot with the required real cutout, then configure the five remaining collections through the shared engine.
3. Complete performance hardening (especially mobile main-thread work and LCP), full six-page link/state/accessibility checks and physical-device checks before launch. No new backend or payment service is needed: purchases continue through the live store or its official WhatsApp number.

The page is ready for this hero review, not a claim that all collection pages or the final performance pass are complete.

## Landing-page link correction

The hero photo, shop-by-category list and explorer Browse link now use the shared local-route resolver, matching the header and mobile menu. Production HTML was checked: all six rendered Gelato/Sorbet collection entry links use `/gelato-sorbet`, with no remaining live Gelato collection URL on the landing page. The production build passed. Actual browser clicks through each of the three corrected entry points reached `http://localhost:3002/gelato-sorbet` and the new `Gelato & Sorbet` heading. See `artifacts/gelato-link-verification.json` and `artifacts/gelato-linked-page-full-width.jpg`. Product purchase links and the new hero's explicitly labelled live-store action retain their official destinations.
