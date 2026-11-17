# Collection snapshot

`products.json` is the collection-page discovery snapshot from 16 November 2026. It is not yet imported into the application. It contains 118 unique products from the six approved collections, with 119 memberships because Joy (Cake) Jars appears in both Cakes and Treats.

- Prices are numeric **naira**, not kobo. Ranges retain `priceMin` and `priceMax`; single prices use `price`.
- `collection` is the primary collection; filter using `collections` to retain genuine cross-listing.
- `status` has exactly three purchase states: `In stores`, `Order on WhatsApp`, `Plain product link`. `stockStatus` is separate inventory information, not another purchase state. Blank `stockLabel` means the API printed no stock text; the boolean API stock value still determines `stockStatus`.
- `actionUrl` preserves the live purchase destination. In-store products point to the live store locator. WhatsApp URLs are the actual product-page anchors, including the official phone number and prefilled message. No message has been sent.
- `description` is the official Store API's short description, converted from HTML to plain text. `tags` combines actual category/tag slugs; it does not infer ingredients, allergens or dietary suitability.
- `image` and `images` are actual primary/gallery source URLs. They are not a claim that the source files satisfy hero-image requirements.
- Unknown fields use `[PLACEHOLDER]`. No required product field was missing in this snapshot. Missing category descriptions and hero cutouts are explicitly marked in `collection-sources.json`.

`collection-sources.json` records the six redirects and real/proposed intro copy, selected hero metadata, product-page HTTP results and SHA-256 hashes of the fetched source HTML. Hashes identify the audited response, not a permanent guarantee that the live site will stay unchanged.

Source method: fetch the six requested pages and homepage; fetch **all pages** of `/wp-json/wc/store/v1/products?per_page=100` (currently two pages, 180 total products); select the six categories, excluding Cake Slices and other out-of-scope categories; fetch every in-scope product page; read purchase actions from rendered category/product HTML rather than deriving them from `is_purchasable`; convert prices using `currency_minor_unit`; preserve real category membership; verify against the rendered cards. Refresh the date and repeat these checks before launch. There is no automatic refresh job yet.

Discovery validation passed: 118 product-page HTTP 200 responses; 119 rendered card price comparisons; 23 decoded WhatsApp links with the official number, correct name and product URL; 29 price ranges; three alcohol badges; 13 out-of-stock records; all required fields and unique slugs; retained cross-listing; no excluded product records. Six selected hero originals were downloaded and verified as 800×800 JPEG without transparency. This did not test the WhatsApp app, send orders, render collection pages or measure their performance.

See [the collection direction](/home/dell/projects/Hans-Rene/COLLECTION_PAGES_PLAN.md) for the approval gate and implementation sequence.
