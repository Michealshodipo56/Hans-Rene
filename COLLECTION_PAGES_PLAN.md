# Collection pages — Stage 4 direction and source audit

**16 November 2026 · Plan ready for approval · Collection UI has not been built.**

## Direction for approval

**Concept:** six windows into the Hans & René sweet shop, each composed around one real dessert, an oversized collection name and a liquid edge that carries the visitor into the catalogue.

Keep the approved centred logo, single navigation row, Fraunces display / DM Sans body, Vanilla / Cocoa / Sunshine palette and soft, organic motion. This extends the existing landing page. The new reference image was not attached to this request; this direction follows the written composition brief and does not claim a visual comparison with that reference.

### Six treatments, one engine

The first five surfaces exactly match the landing-page explorer. Cupcakes gains a related muted rose-lilac surface. These are design colours, not asserted official brand colour specifications.

- **Gelato & Sorbet — `/gelato-sorbet`**: Pistachio surface `#E4E8D6`; melted Vanilla drip `#F7F2E8`; **GELATO** across the upper centre. Pistachio as the initial real product, upright, with sprinkles and small melt-shaped droplets. Cocoa/surface contrast **12.61:1**; muted text/surface **5.31:1**.
- **Cakes — `/cakes`**: Peach surface `#F0DFD3`; chocolate ganache drip `#38291F`; **CAKES** placed slightly higher, with the widest product silhouette. Carrot Cake, upright, with cocoa dust and warm gold-toned crumbs. Cocoa/surface **12.15:1**; muted/surface **5.11:1**.
- **Treats — `/treats`**: Rose surface `#EEDDDC`; caramel drip `#A86536`; **TREATS** slightly left of centre. Chocolate Chip Cookie, approximately −4° in its future cutout treatment, with sugar crystals and cookie crumbs. Cocoa/surface **12.01:1**; muted/surface **5.05:1**.
- **Loaves — `/loaves`**: Oat surface `#E9DDCB`; honey drip `#C59641`; **LOAVES** above a lower, wider product composition. Banana Loaf, approximately +2°, with oat-shaped flakes and fine flour dots. Cocoa/surface **11.75:1**; muted/surface **4.94:1**.
- **Pastries — `/pastries`**: Butter surface `#F1E5C8`; jam drip `#82463F`; **PASTRIES** spanning the upper width. Beef Pie, approximately −3°, with pastry flakes and powdered-sugar dots. Cocoa/surface **12.59:1**; muted/surface **5.30:1**. Jam is a collection-level decorative treatment, not a claim about the featured beef pie's filling.
- **Cupcakes — `/cupcakes`**: Rose-lilac surface `#EBDDE6`; frosting drip `#C79EAF`; **CUPCAKES** set smaller to preserve the whole word. Salted Caramel cupcake, upright and comparatively tall, with sprinkles. Cocoa/surface **12.02:1**; muted/surface **5.05:1**.

Primary text is Cocoa `#282219`; secondary text is `#625C51`. On Vanilla `#F7F2E8`, their contrasts are **14.12:1 / 5.94:1**. Sunshine `#F7C948` buttons use Cocoa only (**10.05:1**). Cocoa buttons use Vanilla (**14.12:1**); the deep Cocoa footer uses Vanilla (**12.50:1**). Drips carry no text. The supporting content sits on a stable surface, away from particles and drips. Decorative word tint is not used for the actual heading or controls. Ratios were calculated using WCAG relative luminance, without opacity.

### Layer stack and composition

Back to front: **collection surface → decorative word → back particles → real product/photo slot → front particles → SVG drip edge → accessible content**. Decorative layers are `aria-hidden` and ignore pointer events. A separate visible `<h1>` names the collection; one clear hero CTA, **Explore the flavours** or **Explore the collection**, jumps to its catalogue. Prices appear below the hero.

Desktop uses the existing 12-column grid and a central product stage, with supporting copy in a compact lower side block. Keep at least two thirds of every decorative letter visible: overlap only its bottom quarter; in the temporary photograph treatment, keep the photo completely below the word. Do not crop words at the viewport edge. Fraunces 500, leading 0.98; responsive word sizing varies with word length. The real heading uses `clamp(2.25rem, 4.5vw, 4.75rem)`; body retains the approved fluid scale and maximum 60ch measure. Reuse the existing spacing tokens.

Mobile is a separate stack: whole word → centred product → supporting heading/copy/CTA → short drip edge. Product stage approximately 260–320 CSS px, 44px minimum controls, no pointer effects and no fixed full-screen height. Desktop and mobile will both have a clear path into the catalogue without an oversized empty hero.

### Asset decision, before building

All six selected product originals were downloaded and inspected with Sharp: **800×800 JPEG, no alpha channel**. None satisfies the requested transparent 1600px hero specification.

Build a conspicuously labelled **“Hero photography placeholder — high-resolution cutout required”** slot using the authentic photograph with its existing background. Contain the complete image in a smaller central photographic plate; cap it at 400 CSS px on desktop and 320px on mobile. At 1920px, let the word, spacing and drawn particles carry the composition. Do not stretch an 800px photo across the hero, erase its background with CSS tricks, upscale it, or invent a replacement dessert. Product overlap with the word begins only when a suitable real cutout replaces this slot.

**Missing assets:** one real, consistently lit, transparent cutout each for Pistachio, Carrot Cake, Chocolate Chip Cookie, Banana Loaf, Beef Pie and Salted Caramel cupcake, at least 1600px on the long side. Deliver AVIF/WebP with alpha and a PNG fallback; check the PNG fallback against the mobile weight budget too. Preserve the real product's appearance. No AI product imagery is approved.

The source site is not universally limited to 800px: newer Gelato Tubs gallery photographs and some treats have larger originals. One Fior di Latte scene was downloaded and visually inspected; it has a ramekin, wafer, table and orange background, so it does not fill the transparent Pistachio slot. Source URLs, actual selected-image dimensions and this exception are recorded in `data/collection-sources.json`.

### Motion and transfer budget

Reuse 180 / 480 / 900ms duration tokens, ease-out `(0.16,1,0.3,1)`, ease-in-out `(0.65,0,0.35,1)` and snap `(0.34,1.56,0.64,1)`. Three patterns only: masked heading line, product opacity/scale, supporting-copy fade/rise. A 900ms entrance reveals the word, settles the product from 1.035 to 1, introduces particles at 60ms intervals capped at 300ms and extends the drip edge last. Navigation, real heading, body and CTA remain usable immediately.

The LCP image must paint immediately: keep the image itself opaque from first render and apply the settling scale/rise to its wrapper. This retains the entrance without delaying the photograph behind an opacity-zero LCP animation. Reduced motion has no entrance displacement, masking, scaling or parallax and no looping drops.

Seeded SVG/CSS particles: maximum **24 mobile / 48 desktop**, split into back/front groups; use at most six stagger groups. No star motifs. Desktop fine-pointer depth limits are 4px back / 8px product / 14px front. GSAP owns pointer/scroll transforms on nested wrappers; CSS owns the separate hover/tap response, capped at 1.02 scale and 2° rotation. ScrollTrigger drifts layers by at most 5% as the hero leaves, with no pinning. SVG drips animate their wrapper's transform, never path `d` on mobile. At most two slow decorative drops, paused off-screen and in hidden tabs; particles need no continuous loop. Every subscription/timeline is cleaned up.

**Mobile first-view target: ≤500 KiB transferred**: route JavaScript ≤170 KiB, CSS ≤25 KiB, fonts ≤70 KiB, hero ≤180 KiB (hard ceiling 200 KiB), logo/other assets ≤15 KiB, HTML/RSC ≤40 KiB. Preload exactly the responsive hero source selected by the browser; serve AVIF/WebP and the required PNG fallback without duplicate downloads. Lazy-load below-fold images and quick view; keep the full 118-product snapshot on the server and send only the selected collection's filter/sort data. Load scroll orchestration after the initial render. These are budgets, not measured results.

### Narrative, navigation and transitions

After the hero: **quiet real intro → cinematic featured product → dense filterable catalogue → next-collection bridge → shared footer**. Omit testimonials: no reuse permission is established. Reuse live homepage intro copy for Gelato, Loaves and Treats; Cakes, Pastries and Cupcakes have no dedicated source description, so their new lines remain visibly **[PROPOSED COPY]** until approved.

Catalogue cards retain the landing page's photography, image-change interaction and price hierarchy. Add native sort controls (name, price low/high; ranges sort by minimum and keep both ends visible), Gelato/Sorbet/Alcohol filters, a product count, clear reset/empty states and keyboard-accessible quick view. Quick view uses the existing dialog approach, Escape/focus restoration, real descriptions and the correct external action. Preserve actual out-of-stock information separately from purchase type. Image failures retain product names, pricing and a working source link.

Reuse the centred-logo navigation and add a six-collection switcher with `aria-current`. Update landing Browse/category links when the corresponding routes exist. Landing section links on collection pages return to `/#story` or `/#locations`; out-of-scope destinations continue to the live site. Next-collection bridge order: Gelato → Cakes → Treats → Loaves → Pastries → Cupcakes → Gelato, previewing the destination's surface and drip colours.

**Proposed route technique: Motion on a small shared route shell**, reusing the installed dependency rather than enabling an experimental routing API. Carry the destination surface through an opacity crossfade behind the incoming content; use the same 180ms content fade for every internal route, including the homepage. Avoid full-page raster snapshots and exit animations that delay navigation. The plain content fade is also the fallback when a richer surface handoff is unavailable. Native link semantics, back/forward scroll restoration and new-tab shortcuts remain intact; new navigations scroll to top and focus the main heading after route resolution. Reduced motion removes the route fade. Each node has one animation owner.

## Source audit and implementation sequence

Directly fetched the homepage, six source pages, both pages of the public Store API (180 total products), and **all 118 in-scope product pages, each HTTP 200**. The five `/product-category/.../` sources redirect to the shorter routes above. Category pages contain no separate category description; the API category descriptions are empty. `data/products.json` stores the real descriptions, image/gallery URLs, stock state, prices/ranges, category tags, purchase state and source URLs, dated **16 November 2026**. The audit JSON records source hashes and per-product fetch results. This is a local snapshot, not live inventory.

- **Gelato & Sorbet:** 48 products; all 48 **In stores**.
- **Cakes:** 24 in-scope products; 23 **Order on WhatsApp**, one plain product link (**Joy (Cake) Jars**). The additional Cake Slices listing is excluded.
- **Treats:** 18 products; all plain product links.
- **Loaves:** 5 products; all plain product links.
- **Pastries:** 10 products; all plain product links.
- **Cupcakes:** 14 products; all 14 **In stores**.

Joy (Cake) Jars is cross-listed in Cakes/Treats, so there are 119 collection memberships and 118 unique products. The snapshot contains 29 price ranges and 13 out-of-stock products. Alcohol badges occur on Black Forest gelato, Risky Whisky and Tiramisu gelato; retain **CONTAINS ALCOHOL** without inferring alcohol from other flavour names.

For the 23 cake orders, the actual product-page WhatsApp anchors use `https://wa.me/2348087773333` and a prefilled message containing the real product name and URL. All 23 were decoded and checked. In-store actions lead to the existing store locator; other actions say **View on live store**. Display **“Prices as of 16 November 2026. Final prices and availability are confirmed on the live store.”** Never replace ranges with only a starting price. No local cart, checkout, account or simulated ordering is included.

1. **Current gate — approve this plan.** Only source data and planning documents change at this step.
2. **Gelato hero only**, using the shared engine and the declared real-photo placeholder; inspect desktop/mobile and stop for review.
3. **Gelato template content and collection navigation**, then stop for review.
4. **Remaining five collections through configuration**, then review.
5. **Hardening:** inspect all six at 360, 390, 768, 1024, 1280, 1440 and 1920 CSS px; keyboard/focus/dialog checks; reduced motion; empty/404/image error states; price/state/link audits; production build and running dev server; real mobile Lighthouse figures including the hero LCP element. Report lab figures, measured transfers and remaining limits without claiming real-user INP from a Lighthouse run.

**Verification at this gate:** source-page fetches, data consistency, image metadata and link formation only. All 119 rendered collection-card prices matched the snapshot, including range endpoints and the cross-listed product. No new collection UI exists yet; no collection screenshots, build impact or Lighthouse result is claimed. No WhatsApp message was sent, and the WhatsApp app/order flow has not been tested.
