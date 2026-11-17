# Stage 4 — The tasting counter

Landing page only. The collection explorer is implemented; no additional commerce routes or checkout were built. This is the Stage 4 review checkpoint, before final hardening.

## What works

- Five collections: Gelato, Cakes, Pastries, Loaves and Treats, each with its approved surface colour and editorial headline.
- Twelve authentic products with official descriptions, dated NGN prices, cake price ranges and stock state. Zobo and Agbalumo introduce flavours specific to the brand's Nigerian roots.
- Gelato/Sorbet and Cakes/Cupcakes filters. Counts explicitly describe this handpicked selection, not the full shop inventory.
- Product thumbnails, previous/next navigation, wrapping within the active filter and retained product/filter choices when switching collections.
- ArrowLeft/ArrowRight/Home/End collection tabs, visible focus, selected indicators beyond colour and live selection announcements.
- Accessible product previews with real product links. Radix traps focus, Escape closes, and focus returns to the preview trigger. Whole-cake previews show the full price range and bakery pickup information.
- Loading, image-error and retry states. Product information and the shop link remain usable if the photograph fails.
- Landing-page collection links and all product links lead to the existing official storefront. No purchase, account, payment or cart simulation.

## Motion implementation

Reuses the existing 180/480/900ms tokens. Motion owns the explorer: five background layers crossfade over 480ms; headings/copy move 12–16px into place; the new photograph appears after its load event. Keyed photo components isolate late load/error events from later selections. Selection state updates synchronously and never waits for a timeline. Outgoing copy is removed immediately to avoid overlapping accessible headings during rapid navigation.

The existing GSAP yellow disc still travels from the hero to the collection heading. GSAP does not animate explorer nodes. CSS handles tab indicators and small press feedback. Reduced-motion branches remove displacement and make state changes immediate. Final runtime testing with the system reduced-motion preference remains Stage 5; it is not claimed as completed here.

## Verified

- `npm run build`: pass, including TypeScript; only the landing route and framework not-found state.
- `npm run typecheck`: pass.
- `npm test`: **8/8 pass**, covering remembered filters/products, next/previous wrapping, single-product filters, filter consistency, stale/invalid inputs, rapid collection changes, price/availability semantics and responsive asset completeness.
- Browser checks of all 12 product selections: title, image path, selected thumbnail and official product URL agree.
- Sorbet and Cupcake filters, disabled single-item navigation, retained choices and out-of-stock messaging checked in the browser.
- Preview focus trap tested with Tab/Shift+Tab; Escape and focus restoration checked. Mobile cake preview shows ₦75,000–₦145,000 correctly.
- Intentionally removed the pudding photo files locally to exercise the real error state, restored them, then verified that retry displays the photograph. The temporary 404 was expected test evidence, not an unresolved failure. Retry now explicitly retains focus on the photograph region rather than losing it to the document body.
- Horizontal-overflow checks passed for the landing page and preview dialog at **360, 390, 768, 1024, 1280, 1440 and 1920px**. Checked the longer Salted Caramel Cupcake title. Visual review covered desktop explorer, mobile counter and mobile preview.

## Production mobile audit

Lighthouse report: `artifacts/lighthouse-stage-4-mobile.json`, production server on port 3002.

| Metric | Actual result |
|---|---:|
| Performance | 74 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 63 |
| FCP | 1.0s |
| LCP | **3.5s** |
| CLS | **0** |
| Total blocking time | **690ms** |
| Initial transfer | **363KiB** |

LCP does **not** meet the <2.5s target. INP is unmeasured; TBT is not INP. SEO is intentionally limited by review-build noindex. The automated accessibility score does not establish complete WCAG compliance. These are lab results from this machine, not field metrics.

## Weight budget

- Modern-browser initial JavaScript references: approximately **197KB gzip**, within the 210KB allocation. The legacy `noModule` fallback is excluded because modern browsers do not execute/download that script. Counting it initially overstated the modern payload.
- Initial Lighthouse transfer: **363KiB**, within the 500KB cold-load ceiling.
- Conservative default-page scrolling estimate: **627KB** including every built JS chunk (301KB gzip, even legacy/unused chunks), CSS (11KB), fonts (66KB), default mobile images and thumbnails (234KB), HTML (13KB). This stays within the 650KB working ceiling, before headers.
- Switching collections loads additional product photographs on demand; the 627KB estimate is not the total for downloading all twelve large photos. Preview/menu code is deferred until requested. No 3D, video, trackers or remote font requests.

## Evidence and next steps

Screenshots: `artifacts/stage-4-desktop-explorer.jpg` and `artifacts/stage-4-mobile-preview.jpg`.

1. Improve mobile LCP and main-thread work, especially animation code loaded before the counter is visible.
2. Finish reduced-motion runtime checks, assistive-technology review and the complete landing-page accessibility pass.
3. Refresh product/outlet data, review final copy and prepare publication only after the requested review gates.

All changes are committed locally on `codex/landing-explorer`. No remote repository or deployment has been created.
