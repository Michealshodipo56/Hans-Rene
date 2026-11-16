# Live shop and collection-page review

**Reviewed: 16 November 2026.** Fresh inspection of the public Hans & René platform, following the Gelato hero checkpoint. This supplements the original website analysis with the current shopping-page structure and observed behavior.

## Main finding

The live collections are complete browsing destinations: a photographic banner establishes the category, then a dense catalogue quickly exposes the available range, product names, prices and ordering routes. Their strongest feature is the amount of real food photography visible together, followed by alternate photographs on hover. Our current Gelato route completes the approved hero checkpoint; the next implementation step needs the full catalogue and supporting content below it.

## Shared page structure

The [Shop](https://hansandrene.com/shop/), [Gelato & Sorbet](https://hansandrene.com/gelato-sorbet/) and [Cakes](https://hansandrene.com/cakes/) pages use a shared sequence:

1. Sticky white navigation with the centred logo, category links, search and account access.
2. A full-width food photograph with a dark overlay, short brand tagline and white category heading. Gelato adds a mini-scoop product action; Cakes adds a custom-cake action. At the inspected 1280px desktop width, the category banner was approximately 480px tall below the header.
3. A pale blue catalogue surface and category pills. Active desktop pills are dark; other options are white. The pills are navigation links to different category URLs, rather than an in-place product-filter control.
4. Four product columns on desktop, with rounded square photographs, small category labels, prominent names and prices beneath. Cards have no enclosing white panel. Many photographs have deliberately different coloured backgrounds.
5. An FAQ prompt, newsletter form and shared multi-column footer. A floating cart control and return-to-top utility are also present.

On mobile, the header becomes a menu/logo/search/account arrangement, category pills become a native dropdown, and products use two columns. I exercised the dropdown from Pastries to Loaves successfully. The newly loaded page reset the dropdown to its generic category placeholder rather than marking Loaves as selected. See [Pastries](https://hansandrene.com/pastries/) and [Loaves](https://hansandrene.com/loaves/).

## Page-by-page coverage

- **[Shop](https://hansandrene.com/shop/): 20 rendered products.** This is a limited mixed selection of Treats, Loaves and Pastries, not all 180 API products. Sixteen cards provide a second photograph. No pagination or load-more link was found in the inspected page. Eighteen cards currently carried an Out badge.
- **[Gelato & Sorbet](https://hansandrene.com/gelato-sorbet/): 48 products.** Navigation covers the combined range, Gelato, Sorbet and alcohol-infused flavours. Forty-six cards have alternate photographs. All displayed purchase states are In stores. Preserve the explicit alcohol badges. A Sorbet pill click navigated to `/sorbet/`.
- **[Cakes](https://hansandrene.com/cakes/): 25 displayed listings, 24 in the approved scope.** The additional listing is Cake Slices. Twenty-three products link to WhatsApp; Joy (Cake) Jars has a plain product link and is also listed under Treats. Navigation groups Cakes, Cupcakes and Cake Slices. Most products use real price ranges rather than a single starting price.
- **[Treats](https://hansandrene.com/treats/): 18 products.** Fourteen cards have alternate images. Products include cookies, puddings, crisps, granola, oats and cake jars. Seventeen cards currently carried Out badges; that is an inventory observation, not a reason to remove the range from browsing.
- **[Loaves](https://hansandrene.com/loaves/): five products.** Banana, Carrot, Lemon and Marble are ₦15,500; Vanilla is ₦13,500. Each has a second photograph. All five displayed Out badges during this review.
- **[Pastries](https://hansandrene.com/pastries/): ten products.** This includes savoury pies as well as brownies and doughnuts; it is not solely a sweet pastry range. Eight have alternate photographs and eight displayed Out badges.
- **[Cupcakes](https://hansandrene.com/cupcakes/): 14 products.** It is a separate collection, with eleven alternate-photo cards. All displayed purchase states are In stores. Some products have ranges, so the template cannot assume one fixed price for every cupcake.

There are still **118 unique products in scope**, with Joy (Cake) Jars cross-listed. Category membership and all 118 recorded prices/range endpoints matched the existing snapshot on this fresh API comparison.

## Product-detail journeys

Six representative product pages were fetched: Pistachio, Carrot Cake, Banana Loaf, Beef Pie, Chocolate Chip Cookie and Salted Caramel cupcake. Carrot Cake and Pistachio were also inspected in the browser.

The common detail composition places a large photograph and thumbnail gallery beside the name, price and short product description. Breadcrumbs provide a route back to the category. Related products and the FAQ/footer follow. Original/gallery sources are real product photographs; the selected sample galleries expose a principal and alternate view.

The [Carrot Cake detail](https://hansandrene.com/product/carrot-cake/) displays **₦75,000–₦145,000**, a WhatsApp action and bakery pickup instructions. It specifies the Victoria Island bakery address and a 24-hour pickup interval. Its actual WhatsApp anchor uses `2348087773333` and includes both the product name and its official URL. No message was sent. A gallery thumbnail was exercised, but its completed active-slide transition was not independently confirmed, so this review does not certify the gallery behavior end to end.

The [Pistachio detail](https://hansandrene.com/product/pistachio/) displays **₦4,000**, its product description, in-store availability guidance and a mini-scoop product link. It does not present a local online-buy flow. The [Salted Caramel cupcake](https://hansandrene.com/product/salted-caramel-cupcake/) similarly belongs to the in-store collection; simple bakery products instead lead through their live detail pages. Preserve purchase type separately from stock availability.

## Interaction observations and issues

- **Alternate photography works.** I observed the Apple Crumble card change from its coloured-background product image to its real plated/lifestyle view while the pointer was over the photograph. The change is appetising and worth preserving. Touch needs an explicit alternate-view control in our version because hover cannot be its only access path.
- **Quick View was not operationally verified.** Links exist in the source HTML, but their computed display was `none` in the inspected desktop Shop session. Do not describe that as a functioning modal or copy a hidden control into the rebuild. Our planned quick view must be an accessible, tested feature.
- **Lazy loading can leave blank card areas temporarily.** Gray placeholders were visible before the real images loaded; the product images subsequently loaded after scrolling. Avoid dependent entrance/loading chains that hide the catalogue unnecessarily.
- **Search needs further validation.** The mobile search overlay opened, accepted Pistachio and submitted to the product-search URL. The resulting Shop page initially listed unrelated names, including 5 mini scoops and Agbalumo. Search accuracy was not established; the presence of a search field alone is not evidence of correct filtering.
- **No price-sort control was found** on the inspected collection pages: the available native select was a category selector. Working name/price sorting is an improvement required by our approved brief.
- **The source changes over time.** Cached web extracts still described some older Add to cart behavior and stock states. Fresh HTML, browser observations and current API responses take precedence for this audit.

## Inventory freshness

The fresh Store API still returns 180 total products. Across our 118 in-scope products, **17 changed from in stock to out of stock**, moving the count from **13 to 30** since `data/products.json` was captured. Examples include Apple Crumble, Banana Loaf, Beef Pie and Chocolate Chip Cookie. No prices changed in the comparison.

The approved snapshot is preserved as a historical baseline, rather than silently overwritten by this review. `data/live-shop-review.json` records the current page counts, source hashes, stock changes and price comparison. Refresh product availability before building the catalogue and keep the visible snapshot date/final-store confirmation. Do not infer purchase state solely from an API stock flag or an ingredient claim from a flavour name.

## What this means for the new pages

The next Gelato checkpoint should provide a complete shopping page beneath the hero: real collection introduction, one featured product, all 48 products with names/prices/in-store actions, Gelato/Sorbet/Alcohol filters, useful sorting, accessible quick view and a bridge to the next collection. Keep a clear route into that catalogue near the top of the page. The premium treatment needs to keep multiple desserts visible together and support discovery throughout the page.

Retain the real product/gallery pairs, complete price ranges, stock labels, ordering destinations and practical pickup information where relevant. Add current-category indicators, labelled controls, visible focus and clear empty/image-error states. Category routes should use the shared template and configurations; purchasing continues on the official store or WhatsApp, per the approved scope.

## Evidence and limits

Fresh HTTPS fetches: seven shopping/collection pages, six representative product pages and both pages of the current Store API. Browser inspection covered all six collection routes, desktop and mobile catalogue layouts, a real image-hover swap, mobile category navigation, search submission and the two representative detail journeys. This was an examination of the live platform, not a change to its content. No cart changes, checkout actions, account actions, subscriptions or orders were made.

Evidence: [desktop shop](/home/dell/projects/Hans-Rene/artifacts/live-shop-desktop.jpg), [mobile pastries](/home/dell/projects/Hans-Rene/artifacts/live-shop-mobile.jpg), [structured audit](/home/dell/projects/Hans-Rene/data/live-shop-review.json). No Lighthouse or new application tests were run for this read-only audit. Existing application behavior is unchanged.
