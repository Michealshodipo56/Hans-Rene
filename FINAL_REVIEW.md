# Landing page — final review

16 November 2026. Implementation covers one landing page, with the hero, collection explorer, featured desserts, story, celebrations, outlet finder and footer. Styled framework loading/error/not-found states are included. Shopping and enquiry destinations use the brand's existing services.

## Stage 5 changes

- Removed Motion from the initial explorer dependency graph. CSS now owns its background, image and copy transitions, using the existing 180/480/900ms tokens. Motion loads for menu/preview dialogs when requested; GSAP/ScrollTrigger owns the shared yellow disc and narrative reveals.
- Added 640px product derivatives. The initial mobile explorer reuses the hero image rather than fetching another 800px copy.
- Initial modern JavaScript references dropped to approximately **146KB gzip**, below the 210KB allocation.
- Guarded asynchronous animation setup against stale work when motion preferences change or components unmount.
- Fixed header/footer/mobile collection and home links so they return to the landing page from the 404 state. Made the 404 main landmark a skip-link focus target.

## Functional checks

- Production build and TypeScript: pass. Eight explorer regression tests: pass.
- Keyboard: skip link focuses main; menu opens/closes; collection tabs support directional keys/Home/End; product controls activate with Enter; preview traps focus with Tab/Shift+Tab, closes with Escape and returns focus to its trigger.
- Accessibility-tree review: one H1, named landmarks, labelled controls, product/state announcements and no missing image alt attributes. This does not substitute for a manual screen-reader session.
- Runtime reduced-motion audit: **pass**. Chromium's reduced-motion preference was forced for a Lighthouse custom audit. The hero heading, shared disc, explorer editorial copy, product copy and surface samples all had `animation: none`, zero transition duration, visible opacity and no transforms. Scroll behaviour was `auto`. The report retains the actual observed values.
- Responsive horizontal-overflow checks pass at 360, 390, 768, 1024, 1280, 1440 and 1920px. Previous-stage dialog sizing, all 12 product selections and failure/retry checks remain covered; production mobile menu/preview and final desktop/mobile hero were re-inspected.
- HTTP checks of all 23 unique official product/content destinations returned 200. Telephone, WhatsApp and map URLs are constructed from published contact details; no message, call or transaction was submitted.
- No browser warning/error logs captured in the final production inspection. The styled 404 was rendered and navigation home was verified.

## Performance evidence

| Mobile lab metric | Stage 4 | Final Stage 5 |
|---|---:|---:|
| Initial transfer | 363KiB | **272KiB** |
| Performance score | 74 | **77** |
| Accessibility | 100 | **100** |
| Best practices | 100 | **100** |
| SEO | 63 | **63** |
| LCP | 3.5s | **3.1s** |
| CLS | 0 | **0** |
| Total blocking time | 690ms | **670ms** |

The intermediate Stage 5 run scored 85 with 300ms TBT and 3.2s LCP. Both reports are retained because this local machine's timing varied. The final report reflects the latest code; results have not been cherry-picked. **The <2.5s LCP target remains unmet. INP is unmeasured; TBT is not INP.** The 500KB initial mobile transfer budget and CLS target pass. SEO is deliberately limited by preview noindex metadata.

These are Lighthouse 12.8.2 production lab results using simulated mobile throttling, not field measurements on customers' devices. Automated accessibility scores do not certify WCAG compliance. Real-device testing, Safari/Firefox checks and manual NVDA/VoiceOver reading have not been performed.

## Real content and external services

All product photography, logo, descriptions, prices and outlet details are sourced from the official site; the local snapshots are dated. Campaign headlines and short editorial captions are proposed copy. No placeholder product, founder, testimonial or outlet imagery is used. No live inventory connection, payment integration, local cart, newsletter backend or deployment is configured. Product choices, final stock, fulfilment and payment are handled on the official store. The landing-page explorer and outlet finder are functional, not simulated purchase flows.

## Evidence

- `artifacts/final-desktop-hero.jpg`
- `artifacts/final-mobile-hero.jpg`
- `artifacts/stage-4-desktop-explorer.jpg`
- `artifacts/stage-4-mobile-preview.jpg`
- `artifacts/lighthouse-stage-5-final-mobile.json`
- `artifacts/lighthouse-stage-5-reduced-motion.json`

Production review: http://localhost:3002. Development: http://localhost:3000. Changes are committed locally on `codex/landing-explorer`; no remote push or publication has been performed.

## Next changes by impact

1. Further reduce initial main-thread work and confirm LCP/INP on a physical mid-range phone and the intended hosting environment.
2. Run a manual NVDA/VoiceOver session and cross-browser device review; address any findings before release.
3. Connect a validated live catalogue feed and prepare hosting/indexing after final brand/content review.
