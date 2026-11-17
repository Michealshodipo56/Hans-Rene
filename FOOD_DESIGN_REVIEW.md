# Product-led landing-page revision

16 November 2026. Reworked the opening in response to the request for a more appetising, recognisably food-focused shop experience.

## Changes

Story/header adjustment: reduced story padding, heading/photo scale and internal gaps while retaining every paragraph and milestone. At 1377px CSS width its height reduced from 984px to 759px (about 23%). The single-row header now uses equal left/right grid columns with the logo in the center column; browser measurement places its center within 0.1px of the document center. Production build/TypeScript pass; the inspected desktop layout has no horizontal overflow. Review captures: `artifacts/compact-story-section.jpg`, `artifacts/centered-logo-header.jpg`.

Latest refinement: the header now has one navigation landmark and one row, with category links between the logo and story/location/shop actions. Below 1200px, categories move into the accessible menu rather than becoming another row. The desktop hero photo arrangement is approximately 8% smaller. Custom outline gelato, cake, cupcake and cookie icons replace decorative stars in the hero note, category ribbon, moving yellow disc and collection explorer. The official product description's reference to star apple is unchanged.

Validation for this refinement: production build/TypeScript and all eight regression tests pass; a source search finds no remaining decorative star glyphs. Browser inspection confirms one header navigation, no horizontal overflow at the inspected widths, seven category destinations in the menu, Escape dismissal and focus restoration. The final desktop inspection at 1301×950 and mobile-menu inspection at 582px CSS width passed; browser zoom affected the viewport override, so requested dimensions are not represented as independently verified exact breakpoints here. No warning/error logs were captured. Screenshot: `artifacts/single-nav-dessert-icons.jpg`.

- A dessert spread replaces the former typographic poster and three isolated products: shared gelato, vibrant Zobo sorbet, carrot cake and brownies. All four photographs remain visible in the mobile composition. Hero prices have been removed.
- A more expressive header adds the gelateria/patisserie descriptor, seven dessert-category links, brand copy and a stronger shop action.
- The first section after the hero is now **Meet your sweet favourites**: eight simultaneously visible products in a compact four-column desktop/two-column mobile layout, with real names, prices and official product links.
- Actual alternate photographs from each product gallery reveal on hover/focus or through the touch-friendly view button. They are requested on browsing intent; the first photograph stays visible until the alternate has loaded.
- A shop action and seven category destinations follow the products. The existing **What are you in the mood for?** explorer comes after this showcase and category navigation.
- The previous sparse **Worth making room for** composition has been removed. The shared yellow disc now connects the hero to the first product section, matching the revised narrative.

## Verification

- Production build passes, including TypeScript. Existing explorer regression tests: **8/8 pass**.
- Browser order check: hero → products → tasting counter. Hero text contains no price symbol; the showcase contains eight product articles.
- All eight alternate controls and primary/alternate photograph loads were verified. The final on-demand implementation was also checked with keyboard Space; the loaded alternate displays at full opacity while the primary remains safely underneath.
- Horizontal-overflow checks passed at 360, 390, 768, 1024, 1280, 1440 and 1920px. Four hero photographs are present at every width. Desktop uses four product columns, tablet three and mobile two.
- The moved tasting counter still switches collections and filters correctly; the production Cakes → Cupcakes flow showed Salted Caramel Cupcake, the correct ₦2,500 price and one-item navigation state.
- Final production browser inspection captured no warning/error logs. The Cupcakes category destination returned HTTP 200.

## Latest mobile Lighthouse result

`artifacts/lighthouse-food-redesign-final-mobile.json`: **79 performance, 100 accessibility, 100 best practices, 63 SEO**. Initial transfer **392KiB**, CLS **0**, LCP **3.8s**, total blocking time **400ms**. The accessible-label audit passes. SEO remains intentionally limited by review noindex metadata.

The richer opening stays within the 500KB initial transfer budget, but LCP remains above the <2.5s target and is slower than the previous 3.1s design. This target is still open; INP and physical-device performance have not been measured. The earlier pre-optimization audit is retained separately and is not presented as the final result.

## Evidence

- `artifacts/food-redesign-desktop-hero.jpg`
- `artifacts/food-redesign-desktop-products.jpg`
- `artifacts/food-redesign-mobile-hero.jpg`
- `artifacts/food-redesign-mobile-products.jpg`

Local production preview: http://localhost:3002. This revision changes the landing page only. All shopping destinations use the official store. Asset provenance is recorded in `ASSET_SOURCES.md`.
