# Stage 2 review — 16 November 2026

## Delivered

The Next.js foundation, five collection colours, self-hosted type, layout grid, spacing and motion tokens, responsive navigation, complete hero, collection introduction, footer and styled error/loading/404 states are implemented. Authentic photographs and product links point to the official store. There is no local checkout or simulated transaction. No testimonial is included.

The collection introduction is the destination for the shared-disc animation and contains working outbound collection links. It is not yet the full interactive explorer. Remaining narrative sections and explorer behaviour follow after this review.

## Approved amendments

| Collection | Surface | Contrast with cocoa ink |
|---|---|---|
| Gelato | Pistachio #E4E8D6 | 12.61:1 |
| Cakes | Peach #F0DFD3 | 12.15:1 |
| Pastries | Butter #F1E5C8 | 12.59:1 |
| Loaves | Oat #E9DDCB | 11.75:1 |
| Treats | Rose #EEDDDC | 12.01:1 |

The selected originals are 800×800 despite the catalogue's 684px rendered dimensions. The main image is capped at 400 CSS pixels, supporting photographs at 225/200 pixels, with 400/640/800px responsive derivatives as appropriate. Mobile downloads only the logo and principal product image. No images were artificially enlarged or generated.

One yellow disc moves from a measured hero anchor to the collection marker as the visitor scrolls. There is no pinning. Three smaller interactions: CTA arrow tilt/travel, subtle photo lift/rotation and back-to-top press/icon feedback. Hover effects also respond to keyboard focus and do not gate functionality.

## Motion ownership

- CSS: hero headline line rise, supporting photograph scale/fade and body-copy fade/rise; 180/480/900ms vocabulary with 60ms headline stagger.
- GSAP/ScrollTrigger: only the shared disc; its bundle is requested on the first scroll.
- Motion: mobile menu entrance/exit; its module and Radix are requested on the first open.
- Radix: modal semantics, focus containment, dismissal and return focus.
- Reduced motion: CSS movement is disabled, GSAP is skipped/reverted and menu transitions become immediate. This was checked in source; a full OS-preference and assistive-technology walkthrough remains for Stage 5.

## Verification performed

- `npm run build`: passed, including TypeScript; homepage and not-found route generated successfully.
- Both development and production servers ran and returned HTTP 200.
- A nonexistent route returned HTTP 404.
- Browser layout checks at 360, 390, 768, 1024, 1280, 1440 and 1920px: no horizontal document overflow, one H1, no visible broken images. Tablet photo/caption overlap found during visual inspection was corrected and re-inspected.
- Desktop, tablet and mobile views inspected visually; desktop and mobile screenshots saved.
- Keyboard: Enter opens mobile navigation; Shift+Tab from its first control cycles to its final link; Escape dismisses and returns focus to the menu trigger.
- Collection anchor navigation and back-to-top control exercised. Disc destination checked against its anchor after scrolling.
- No application console warnings/errors observed in the inspected development session. Final Lighthouse console audit passed.
- Last in-app preview reconnection failed with a connection-refused page during handoff; terminal requests to both servers still returned 200. Screenshots and earlier browser checks were completed before this interruption.

## Production mobile Lighthouse

Evidence: `artifacts/lighthouse-mobile.json`. Lighthouse 12.8.2, headless Chromium, localhost production server, simulated mobile at 412×823, DPR 1.75, 4× CPU slowdown, simulated throttled network. Results are lab measurements, not field data.

| Measurement | Result |
|---|---|
| Performance | 91/100 |
| Accessibility | 100/100 |
| Best practices | 100/100 |
| SEO | 63/100; intentional noindex blocks preview indexing |
| First contentful paint | 0.8s |
| Largest contentful paint | 2.7s |
| Cumulative layout shift | 0 |
| Total blocking time | 270ms |
| Total transfer reported | 251 KiB |

LCP is above the requested <2.5s target. It is not presented as a passed performance gate. INP was not measured; total blocking time is not equivalent to INP. The automated accessibility score does not establish complete WCAG conformance.

## Mobile weight budget

Initial target: ≤500KB; complete Stage 2 including deferred interaction modules: ≤650KB.

- Production initial script references: approximately 179KB gzip, below the 210KB JS allocation. Actual Lighthouse network consumption can be smaller because module preloads are not all fetched during navigation.
- Fonts: approximately 66KB combined, below 100KB.
- Hero: approximately 26KB at the audited 640px source; largest 800px AVIF is approximately 42KB, below 95KB.
- Logo: approximately 8.6KB, below 15KB.
- HTML and CSS: approximately 12.4KB gzip combined, below the 80KB remainder allocation.
- GSAP plus ScrollTrigger: approximately 45KB gzip, below the 65KB deferred allocation.
- Conservative whole-page bound including **every production JS chunk**, fonts, mobile images, HTML and CSS: approximately 396KB before protocol headers. This also covers menu code and unused route chunks, and remains below 650KB.
- The final Lighthouse report confirms that hidden desktop supporting images were not downloaded on mobile.

## Review assets

- `artifacts/stage-2-desktop.jpg`: 1440px desktop hero captured during visual review. The final pass subsequently added the visible Pistachio price and increased supporting text sizes; composition is unchanged.
- `artifacts/stage-2-mobile.jpg`: 390px mobile hero with the visible price and adjusted text sizes.
- Local development preview: http://localhost:3000
- Production preview used for Lighthouse: http://localhost:3001

## Next three steps after approval

1. Build the remaining narrative sections: featured desserts, founder story, celebrations and locations, with verified content and suitable real imagery.
2. Replace the collection introduction with the full accessible explorer using a typed catalogue snapshot, product previews and coordinated state changes.
3. Complete hardening: improve LCP/main-thread work, test reduced-motion and assistive technologies, recheck every breakpoint and repeat performance measurement on the complete landing page.

No storefront backend integration, external form service or hosting deployment has been configured at this stage. Those should follow explicit scope decisions in the later stages.
