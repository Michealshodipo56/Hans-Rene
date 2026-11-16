# Stage 3 — Landing-page narrative review

Only the landing page is being implemented. No separate shop, product, cart, checkout, account or contact page was created. Stage 3 completes the narrative sections; the signature collection explorer remains Stage 4 and final hardening remains Stage 5.

## Built

- Four featured desserts arranged asymmetrically, with real product photography, dated prices, descriptions and official product links. Glazed Doughnuts are explicitly out of stock in the snapshot.
- Founder story with the 2010 origin and first gelateria opening in May 2015, editorial typography and a real brand photograph.
- Celebrations with authentic cake and event photography, the official events link and a bakery WhatsApp enquiry link. No message is sent automatically.
- Lagos/Abuja outlet finder: six Lagos locations and one Abuja location, keyboard-operable city tabs, native location selector, persistent selection per city, phone links and Google Maps directions.
- Internal navigation to the new story, celebration and location sections.

The existing hero, shared yellow disc, collection introduction and footer remain part of the same page. The collection introduction still links to the official collections; it is not yet the interactive product explorer.

## Motion

Reuses 180/480/900ms tokens. Supporting images scale from 1.035 and fade; headings rise 14px; copy rises 12px. GSAP/ScrollTrigger loads when narrative content approaches the viewport. CSS handles hover feedback; Motion continues to own the mobile menu. Content remains visible before JavaScript runs. Reduced-motion code skips narrative reveals and disables hover transforms; runtime OS preference testing remains part of the hardening stage.

## Verification

- Production build passes, including TypeScript. Only `/` and the framework not-found state are emitted.
- Development server rendered successfully at localhost:3000.
- Browser horizontal-overflow checks passed at 360, 390, 768, 1024, 1280, 1440 and 1920px.
- Visually inspected desktop story and product compositions, mobile celebrations and the mobile finder. Corrected a caption/inset-image overlap.
- Exercised all six Lagos selections and Abuja. Checked that the rendered name, address, telephone and directions destination change together.
- Tested ArrowLeft, Home and End on city tabs; returning to Lagos retains the selected bakery.
- No browser console errors captured during these checks.
- An automated label/name mismatch on product-image links was corrected by including their visible category/availability text in the accessible name.

## Mobile transfer budget

Final production Lighthouse mobile run (`artifacts/lighthouse-stage-3-final-mobile.json`): **86 performance, 100 accessibility, 100 best practices, 63 SEO**. FCP 1.0s, LCP **3.0s**, CLS **0**, total blocking time **350ms**, initial transfer **264KiB**. The label/name audit now passes. The initial run scored 65 performance with LCP 3.4s and TBT 1,410ms; both reports are retained. The LCP target of <2.5s is not met. INP has not been measured; TBT is not INP. SEO is deliberately limited by the review build's noindex directive. Automated accessibility results do not establish full WCAG compliance.

Initial target remains ≤500KB; retaining ≤650KB as a working ceiling for this longer landing page after scrolling. A conservative asset estimate is approximately **573KB**: all production JavaScript chunks gzip 286KB, CSS gzip 9KB, fonts 66KB, mobile image selections 199KB, HTML gzip 13KB. This includes deferred menu/animation chunks and unused route chunks. It excludes protocol headers and is an asset estimate, not a measured complete scrolling session. Images are lazy loaded; no video, 3D, tracker or remote font is introduced.

## Review files

- `artifacts/stage-3-desktop-story.jpg`
- `artifacts/stage-3-desktop-products.jpg`
- `artifacts/stage-3-mobile-locations.jpg`
- `artifacts/lighthouse-stage-3-mobile.json`: initial audit, before the accessible-label correction.

## Remaining work, in order

1. Complete the five-collection explorer with authentic product previews, real state, accessible controls and coordinated transitions.
2. Complete the landing-page accessibility, reduced-motion and performance hardening, including the mobile LCP and responsiveness targets.
3. Refresh the catalogue/outlet snapshot and review final content before any publication.

No testimonial, invented photography, mock checkout or form submission backend is included. Business data is a dated local snapshot; the official store remains authoritative. Preview metadata intentionally blocks indexing.
