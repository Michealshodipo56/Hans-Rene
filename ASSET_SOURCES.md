# Asset provenance

## Collection hero preview

The Gelato collection hero reuses the authentic Pistachio original listed below, with its original background. It is visibly labelled as a hero-photography placeholder. `pistachio-hero-400.png` and `pistachio-hero-640.png` are PNG fallback encodings/resizes of that original, without enlargement; the existing AVIF/WebP derivatives remain the primary sources. No cutout, invented product or AI photo was introduced. See `data/collection-sources.json` for the six selected hero source dimensions and the outstanding transparent 1600px asset requirements, and `COLLECTION_HERO_REVIEW.md` for the current implementation.

## Product-led opening revision

The revised hero uses the existing authentic `shared-gelato` photograph with real Zobo, carrot-cake and brownie photographs. Product prices appear only in the showcase and explorer. Eight alternate views were retrieved from each official WooCommerce product gallery on 16 November 2026, preserving the actual product identity. All originals are 800×800; 400/640/800px AVIF/WebP derivatives were made without enlargement. Alternate showcase images load on pointer, keyboard-focus or tap intent.

| Local alternate asset prefix | Official source |
|---|---|
| alternate-pistachio | https://hansandrene.com/wp-content/uploads/2025/06/pistachio-pan.jpg |
| alternate-hazelnut | https://hansandrene.com/wp-content/uploads/2025/06/hazelnut-pan.jpg |
| alternate-zobo | https://hansandrene.com/wp-content/uploads/2025/06/zobo-pan.jpg |
| alternate-carrot-cake | https://hansandrene.com/wp-content/uploads/2025/08/carrot-slice.jpg |
| alternate-salted-caramel-cupcake | https://hansandrene.com/wp-content/uploads/2025/08/salted-caramel-cupcakes.jpg |
| alternate-brownie | https://hansandrene.com/wp-content/uploads/2025/08/brownie-pan.jpg |
| alternate-banana-loaf | https://hansandrene.com/wp-content/uploads/2025/06/banana-loaf-view.jpg |
| alternate-chocolate-chip-cookie | https://hansandrene.com/wp-content/uploads/2025/06/chocolate-chip-2.jpg |

The product/gallery snapshot was refreshed from `/wp-json/wc/store/v1/products?slug=pistachio,hazelnut,zobo,carrot-cake,salted-caramel-cupcake,brownie,banana-loaf,chocolate-chip-cookie`. All eight were available with the same listed prices. The supplied brand photographs are used for this requested redesign; no broader reuse licence is claimed.

Retrieved 16 November 2026 from the official Hans & René website for this requested redesign. These brand assets are not represented as freely licensed for unrelated reuse.

| Local asset | Official original | Verified size | Use |
|---|---|---|---|
| logo.png / logo.webp | https://hansandrene.com/wp-content/uploads/2025/05/hansrene-fav-icon.png | 600×600 | Existing unaltered logo; 180px WebP derivative |
| pistachio-* | https://hansandrene.com/wp-content/uploads/2025/06/pistachio.jpg | 800×800 | Main hero photograph; 400/640/800px AVIF and WebP |
| cake-* | https://hansandrene.com/wp-content/uploads/2025/08/carrot-cake-2.jpg | 800×800 | Supporting hero photograph; 400/800px AVIF and WebP |
| cupcake-* | https://hansandrene.com/wp-content/uploads/2025/08/Salted_Caramel.jpg | 800×800 | Supporting hero photograph; 400/800px AVIF and WebP |

Images retain their real product appearance and original backgrounds. Only resizing/encoding was performed. CSS crops and rotates the photographic frames. No AI-generated product, founder, outlet or customer images are used. Mobile uses a media-specific empty source for hidden supporting photographs to prevent unnecessary downloads.

The observed 684px catalogue dimensions were rendered dimensions, not the original-file ceiling for these three assets. Future 684px-only originals should be capped at 342 CSS pixels for a nominal 2× display; high-density screens do not justify fabricating photographic detail.

## Product snapshot

Source: https://hansandrene.com/wp-json/wc/store/v1/products?slug=pistachio,carrot-cake,salted-caramel-cupcake

- Pistachio: ₦4,000, in stock. Original description identifies cream-based gelato with nutty, earthy pistachio flavour.
- Carrot Cake: ₦75,000–₦145,000, in stock. Original description identifies cream-cheese frosting, carrot cake, cinnamon and nutmeg.
- Salted Caramel cupcake: ₦2,500, in stock. Original description identifies chocolate cupcake, sea-salt caramel and chocolate icing.

Hero campaign wording and short captions are proposed new copy. Prices are a snapshot, not a live inventory integration. Product links lead to the official store.

## Stage 3 photography and content

All retrieved from the official site on 16 November 2026. Each photograph has 400px and 800px AVIF/WebP derivatives without enlargement.

| Local name | Official original | Original dimensions |
|---|---|---|
| hazelnut | https://hansandrene.com/wp-content/uploads/2025/06/hazelnut.jpg | 800×800 |
| loaf | https://hansandrene.com/wp-content/uploads/2025/06/Banana-loaf-2.jpg | 800×800 |
| brownie | https://hansandrene.com/wp-content/uploads/2025/08/brownie.jpg | 800×800 |
| doughnut | https://hansandrene.com/wp-content/uploads/2025/08/glzed-d.jpg | 800×800 |
| shared-gelato | https://hansandrene.com/wp-content/uploads/2025/07/hans.jpg | 1000×1000 |
| celebration-cakes | https://hansandrene.com/wp-content/uploads/2025/06/location-7.jpg | 1000×600 |
| event-dessert | https://hansandrene.com/wp-content/uploads/2025/10/HR-event-menu.jpg | 1000×1000 |
| gelato-counter | https://hansandrene.com/wp-content/uploads/2025/06/location-3.jpg | 1000×600 |

The `location-7` source shows cakes, not an Abuja outlet; it is used only for celebrations. The counter photograph is generic brand photography and does not purport to show whichever outlet is selected. The story photograph is not a founder portrait.

Featured snapshot: Hazelnut ₦4,000, Banana Loaf ₦15,500, Brownie ₦3,500, Glazed Doughnuts ₦3,200. Doughnuts were out of stock and are labelled accordingly. Source: https://hansandrene.com/wp-json/wc/store/v1/products?slug=hazelnut,banana-loaf,brownie,glazed-doughnuts

Story: https://hansandrene.com/our-story/. Events: https://hansandrene.com/events/. Outlet details use the official `/store-map-locator/` directory, including its phone numbers where the FAQs differ. Unlisted Monday hours are explicitly called out. Custom-cake enquiries link to the published bakery number via WhatsApp; no message is sent automatically. Prices and opening hours are dated local data, not live integrations.

## Stage 4 explorer snapshot

The curated explorer uses 12 products refreshed from the public WooCommerce Store API on 16 November 2026 (`/wp-json/wc/store/v1/products?per_page=100`, pages 1 and 2). `src/data/explorer-catalogue.ts` preserves the official product descriptions as plain text, currency-normalized prices, cake price ranges and stock state. Category headlines are proposed campaign copy. The listed counts describe this curated selection, not the entire official catalogue. Sorbets and cupcakes are filters within Gelato and Cakes respectively.

New originals below were verified at 800×800. AVIF/WebP derivatives at 160, 400 and 800px were created without enlargement. Explorer photography is capped at 400 CSS px; thumbnails use 160px derivatives. Existing product photographs are reused with additional 160px derivatives.

| Local name | Official original |
|---|---|
| zobo | https://hansandrene.com/wp-content/uploads/2025/06/Zobo-sorbet.jpg |
| agbalumo | https://hansandrene.com/wp-content/uploads/2025/06/agbalumo.jpg |
| lemon-loaf | https://hansandrene.com/wp-content/uploads/2025/06/lemon.jpg |
| chocolate-chip-cookie | https://hansandrene.com/wp-content/uploads/2025/06/chocolate_chip_cookie.jpg |
| sticky-toffee-pudding | https://hansandrene.com/wp-content/uploads/2025/06/sticky-toffee.jpg |

## Font licences

Stage 5 adds 640px explorer derivatives, allowing the initial Pistachio explorer to reuse the hero's already-downloaded 640px image on mobile. No original was enlarged; every asset remains authentic brand photography.

- Fraunces: `@fontsource-variable/fraunces@5.3.0`, Latin normal; optical size instanced to 72, weight range 500–600 with FontTools. OFL retained in `src/fonts/Fraunces-LICENSE.txt`.
- DM Sans: `@fontsource-variable/dm-sans@5.3.0`, Latin variable normal. OFL retained in `src/fonts/DM-Sans-LICENSE.txt`.

No existing Recoleta DEMO font is included. No customer testimonial is reused; permission has not been established.
