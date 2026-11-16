# Direction Note — A Little Sunshine, Served

**Stage 1 · Approved with amendments · 16 November 2026**

## 1. Concept

A sunlit tasting counter where Hans & René’s desserts take centre stage and visitors move between cravings as naturally as choosing flavours in a gelateria.

The yellow disc in the existing logo becomes a recurring circular motif: a product-stage backdrop, collection indicator and small directional detail. Cream surfaces, chocolate-coloured type and close product photography carry the experience. The logo remains unchanged. The opening message is proposed new campaign copy: **“A little sunshine. A lot of sweetness.”** A visible descriptor—“Handcrafted gelato, cakes & sweet treats. Made in Nigeria.”—and **Explore the collection** action explain the offer immediately.

## 2. Typography

**Fraunces**, optical size 72, weight 500 for display and 600 for smaller editorial headings; **DM Sans**, weights 400/500/600 for body, navigation, prices and controls. Use their openly licensed distributions, self-host Latin WOFF2 subsets and retain licence files. This brings soft, sculptural letterforms to the brand without depending on the existing Recoleta DEMO file.

- Hero: `clamp(3.25rem, 7.4vw, 8.75rem)`, leading 0.98, tracking −0.045em.
- Section title: `clamp(2.5rem, 5vw, 5.5rem)`, leading 1.04.
- Product title: `clamp(1.75rem, 2.8vw, 2.75rem)`, leading 1.08.
- Body: `clamp(1rem, 0.94rem + 0.3vw, 1.1875rem)`, leading 1.6, long-copy measure 60ch.
- Labels: 0.75–0.875rem, weight 600, modest uppercase tracking.

## 3. Palette — Vanilla, Cocoa & Sunshine

These are proposed design colours, not claimed official brand specifications.

| Role | Colour | Verified text contrast |
|---|---|---|
| Dominant surface | Vanilla `#F7F2E8` | Cocoa ink: 14.12:1 |
| Primary ink | Cocoa `#282219` | Used for body, controls and headings |
| Sparse accent | Sunshine `#F7C948` | Cocoa ink: 10.05:1 |
| Gelato collection surface | Pistachio `#E4E8D6` | Cocoa ink: 12.61:1 |
| Cakes collection surface | Peach `#F0DFD3` | Cocoa ink: 12.15:1 |
| Pastries collection surface | Butter `#F1E5C8` | Cocoa ink: 12.59:1 |
| Loaves collection surface | Oat `#E9DDCB` | Cocoa ink: 11.75:1 |
| Treats collection surface | Rose `#EEDDDC` | Cocoa ink: 12.01:1 |
| Dark closing surface | Deep cocoa `#38291F` | Vanilla text: 12.50:1 |

Yellow marks the primary action and selected state. Pistachio and peach appear only as collection-stage colour changes. No yellow body text on cream. Colour changes use crossfading layers so text contrast remains predictable.

## 4. Composition and spacing

12-column desktop grid, 8 at tablet, 4 on mobile; content maximum 1600px with fluid 20–80px gutters. Spacing scale: 4, 8, 12, 16, 24, 40, 64, 96, 160px. Section spacing: `clamp(64px, 8vw, 144px)`.

Hero composition: a large typographic poster above an offset photographic still-life strip; the principal dessert overlaps the lower typographic zone without covering words. This is a single composed scene. Desktop balances one dominant product with two smaller supporting crops; mobile uses one principal photograph, shorter line breaks and a full-width action. Product images retain recognisable framing and natural shadows. Fine rules, small indices and a shared baseline connect subsequent sections.

## 5. Imagery

Use real Hans & René assets from the audited catalogue: Pistachio and Hazelnut gelato, Salted Caramel cupcake, Carrot Cake, Banana Loaf and Brownie. Hero: select the strongest real gelato image as the dominant frame, supported by cake and pastry crops. Explorer: one large product image and smaller selectable alternatives. Preserve whole desserts with contained crops; use tighter crops only for texture details. Do not enlarge 684px source images to full-screen photographic backgrounds.

Story and location sections will use verified brand/outlet photography where available. If no suitable image exists, compose that section typographically; no invented founder, store or product photography. Source image quality, logo resolution and font licensing will be checked before implementation. No placeholder visuals are planned. New campaign headings are editorial proposals; business facts and product descriptions remain sourced.

## 6. Page narrative

1. **Opening / cinematic:** restrained navigation, poster headline, dessert still life, collection CTA and secondary Find a gelateria link. Immediate appetite and orientation.
2. **The tasting counter / playful:** signature collection explorer. The visitor chooses a craving and previews real products.
3. **Worth making room for / dense:** four featured products in an asymmetric editorial arrangement, with prices and fulfilment labels. Direct paths to products.
4. **From a Lagos kitchen / quiet:** founder story, 2010 beginnings, first gelateria in 2015, and a link to the full story. Craft and provenance.
5. **For your kind of celebration / cinematic:** a broad cake image with concise event/custom-cake copy and genuine enquiry links.
6. **Find your little corner of joy / practical:** Lagos/Abuja selector, verified outlet information and directions links. No geolocation permission required.
7. **The sweet life, shared / quiet:** a deep-cocoa footer with navigation and contact routes. Newsletter links to the existing service until a submission backend is connected. Testimonials are omitted: a public quote alone does not establish permission for reuse.

## 7. Signature interaction — The Tasting Counter

Five primary tabs: **Gelato, Cakes, Pastries, Loaves, Treats**. Gelato includes a Sorbet filter; Cakes includes Cupcakes. Selecting a collection updates the large image, title, description, background layer, product count and browse destination together. Selecting a product thumbnail updates its actual description, price and availability. A Preview button opens an accessible detail dialog with the correct live product link. Keep the selected product per collection during the visit.

Desktop uses a large central product stage, collection navigation and an adjacent product description. Mobile puts the image above the copy with horizontally scrollable, touch-sized category tabs and explicit previous/next controls. Native links remain available throughout. Arrow keys operate tabs; Escape closes previews and returns focus. Rapid selection cancels stale transitions and resolves to the latest selection. Images are ready before transition; failures show a descriptive fallback with a usable product link.

Landing-page scope is explicit: product and collection links go to the official storefront; account/cart destinations, if displayed, are clearly identified as the existing store. No simulated purchase, payment, account or local cart. Prices/descriptions use a dated local catalogue snapshot, refreshed from the official source during implementation, with final pricing confirmed on the store.

## 8. Motion specification

**Personality: soft and organic.** Token values: micro 180ms; base 480ms; slow 900ms; ease-out `cubic-bezier(0.16,1,0.3,1)`; ease-in-out `cubic-bezier(0.65,0,0.35,1)`; ease-snap `cubic-bezier(0.34,1.56,0.64,1)` reserved for a tiny selected-indicator response. Stagger: 60ms, capped at 300ms.

Three entrance patterns: a 14px line rise from 65% opacity for display headlines; opacity with scale 1.035→1 for supporting photographs; opacity with 12px rise for supporting copy. Headline masking was omitted during implementation to keep all words visible. The principal LCP photograph paints immediately, without an entrance effect. Hero content exists visibly in server HTML and remains readable if animation fails. Navigation and the CTA never wait for a sequence to finish.

GSAP/ScrollTrigger owns editorial entrances and up to 5% desktop image parallax. Motion owns menu/dialog transitions and explorer swaps: outgoing image fades/translates 16px over 180ms; incoming image resolves over 480ms; background layers crossfade over 480ms; copy staggers by 60ms. Each animated node has one owner. Animate transform/opacity; clip only where supported. No pinned scroll sequence, global scroll-speed override, custom cursor, looping hero, video or 3D is needed. Use native scrolling.

Reduced motion removes displacement, masking, scaling and parallax; state changes become immediate or short opacity fades. Hover is a 180ms underline or image scale no greater than 1.02. Touch and keyboard expose the same functions. Future internal routes use one 180ms content fade with focus/scroll restoration; this landing-page stage does not animate departures to the external store.

## Scope and review gate

Build in the requested Next.js App Router, TypeScript and Tailwind stack. Use accessible primitives for the menu, tabs and dialogs. Target LCP <2.5s, CLS <0.1 and INP <200ms; these are targets, not measured results. Verify widths 360, 390, 768, 1024, 1280, 1440 and 1920px during implementation.

**Approved to proceed to Stage 2.** Build tokens, type, grid, motion constants, navigation, footer and complete responsive hero, plus the explorer's introductory landing area needed to demonstrate the shared-disc transition. Pause for desktop/mobile review before building the full explorer and remaining narrative sections. Additional pages remain future scope.

## Approved amendments: asset, interaction and transfer budgets

**Image-resolution plan, before implementation:** inspect WordPress attachment metadata and actual files rather than assuming the 684px rendered catalogue size is the original. The Pistachio source is verified at 800×800. The downloaded Carrot Cake and Salted Caramel cupcake originals also render at 800×800. Retain these real photographs and their existing backgrounds; do not generate replacement products or artificially upscale them. Cap the principal photograph at 400 CSS px and supporting images at 240 CSS px, preserving approximately 2× pixel density. If another original is only 684px, cap its intended 2× display at 342 CSS px. Use composition, typography and the CSS disc to fill larger screens. Produce AVIF/WebP derivatives with responsive widths, no enlargement, and explicit dimensions. The mobile hero uses one photograph; supporting desktop images must not download on small screens. Source upgrades can replace files later without changing the composition.

**Shared element:** one decorative yellow disc starts beside the hero headline, travels diagonally downward as the hero leaves, then contracts into the explorer's circular introductory marker. GSAP owns its transform, scrubbed over the natural scroll interval between two measured anchors. It is a single DOM element, not a crossfade between copies. No pinning or scroll trapping. Recalculate on resize and font readiness. Reduced motion keeps the disc static at the hero; the destination remains understandable without it.

**Three playful details:** the primary action's arrow tilts and travels 3px on hover/focus; the two supporting dessert photographs lift and rotate by at most 2 degrees on hover/focus; the circular Back to top control gives a small press response and a finite icon turn. All retain native cursors, visible keyboard focus and immediate click/touch operation. Disable movement under reduced motion.

**Mobile cold-load budget (production, compressed transfer, 390px at 2×):** initial viewport ≤500KB total: JavaScript ≤210KB, fonts ≤100KB, hero image ≤95KB, logo ≤15KB, HTML/CSS/other ≤80KB. GSAP/ScrollTrigger is a deferred chunk ≤65KB compressed; complete Stage 2 page after scrolling ≤650KB. Below-fold photography is lazy loaded. No third-party trackers, remote font requests, video, 3D or global smooth-scroll library. Measure production transfer sizes separately from dev-mode traffic. Core Web Vitals remain targets requiring a mobile performance run; payload budget alone does not prove them.
