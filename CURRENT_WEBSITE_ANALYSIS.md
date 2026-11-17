# Hans & René Current Website Analysis

**Website reviewed:** [hansandrene.com](https://hansandrene.com/)  
**Audit date:** 16 November 2026  
**Purpose:** establish a complete content, brand, UX, commerce, and technical baseline before designing a more premium modern website.

> This is a snapshot of the live site. Product availability, prices, seasonal ranges, outlet details, and campaign pages can change. They should be revalidated immediately before migration or launch.

## 1. Executive summary

Hans & René already has the foundations of a memorable premium brand: a distinctive name and logo, a playful-but-confident voice, strong product photography, a credible founder story, Nigerian provenance, broad product variety, and an emotionally clear promise around joy and the “sweet life.” The current website communicates all of those ingredients, but it does not yet assemble them into a consistently premium digital experience.

The present site is best understood as four overlapping systems:

1. A brand and storytelling site: homepage, Our Story, gallery, reviews, mission and vision.
2. A large ecommerce catalogue: 180 live Store API products across 12 catalogue categories.
3. A local retail utility: outlets, directions, opening hours, calls, WhatsApp ordering, pickup and delivery.
4. A lead-generation system: events menu capture, contact form, newsletter, careers and reviews.

The rebuild should preserve the brand's warmth, humour, Nigerian identity, product photography, founder narrative, testimonials, mission/vision, catalogue data and practical store information. It should replace the current fragmented architecture with clearer journeys, more editorial visual direction, better product discovery, a trustworthy and consistent ordering model, faster pages, and a robust design system.

### Strongest existing assets

- Memorable positioning: “connoisseurs of the sweet life.”
- Playful product-led copy: “Cone-fessions of a sweet tooth,” “Life’s too short for boring loaves,” and “Happiness comes in bite sizes.”
- A meaningful founder story with expertise from Carpigiani Gelato University and Le Cordon Bleu.
- Strong local relevance and flavour experimentation, including Agbalumo and Zobo.
- Broad premium range spanning gelato, sorbet, cakes, pastries, treats, merchandise, events and gifting.
- Clear mission and vision with continental and global ambition.
- Social proof written in a natural, conversational way.
- Multiple physical outlets in Lagos and Abuja.

### Main weaknesses

- The experience does not feel consistently premium: template-like grids, uneven hierarchy, large blank areas during loading, mixed type systems and generic interaction patterns weaken the brand.
- Product discovery is repetitive. Separate marketing pages and WooCommerce category archives often represent the same ranges.
- Ordering is inconsistent: some products are purchasable online, cakes link to WhatsApp, gelato is labelled “In stores,” and location/delivery rules are not surfaced early enough.
- There are conflicting outlet phone numbers, opening hours, delivery statements and payment information across FAQs, store pages and policies.
- The homepage has no H1, and 8 of 35 indexed standard pages have no H1.
- Many controls and images lack useful accessible names or alt text.
- Anonymous users reaching `/customer-dashboard/` receive homepage content, while the WordPress page content describes an account dashboard.
- Empty, operational and seasonal pages are present in the public sitemap.
- The implementation is heavy: the sampled pages average about 182 KB of HTML, 88 script tags and 45 stylesheets before images and fonts.

## 2. Brand understanding

### Positioning

Hans & René presents itself as a Nigerian premium sweet-and-savoury treats brand, not merely a gelato shop. Its competitive territory combines:

- Italian gelato craft and formal pastry training;
- Nigerian creativity, local flavours and cultural pride;
- indulgence, joy and celebration;
- product innovation and experimentation;
- an approachable, slightly cheeky personality;
- ambitions to become an internationally recognised African treats brand.

### Core brand line and promise

The most important existing positioning line is:

> We are the connoisseurs of the sweet life.

The emotional promise is joy, warmth, relief, celebration and small moments of delight. The rational promise is premium ingredients, craft, variety, innovation and a physical retail presence customers can trust.

### Voice

The voice is playful, appetising and conversational. Its best moments use short wordplay without becoming childish:

- “Crave It. Taste It. Love It.”
- “Treats worth obsessing over.”
- “Cone-fessions of a sweet tooth.”
- “Life’s too short for boring loaves.”
- “Happiness comes in bite sizes.”
- “Got something sweet to say?”
- “Let’s Sweeten It Up.”
- “Join Our Sweet Squad.”
- “Our story — perhaps our best kept secret.”

The rebuild should keep this energy but make utility copy more direct. Checkout, allergens, pickup, delivery, stock and product options should never rely on playful language alone.

### Mission, vision and approach

- **Mission:** “To bring joy to Africa and beyond.”
- **Vision:** “To become a global sweet & savoury treats brand through relentless innovation.”
- **Approach:** curiosity, experimentation, local ingredients, risk-taking, fast action and a refusal to be boring.
- **Scale story:** founded from Mrs. B's home baking journey; first gelateria opened in May 2015; the story page states six Lagos outlets, one Abuja outlet and a team of over 100 “Connoisseurs of the Sweet Life.”

## 3. Current visual system

### Logo and identity

The primary mark is a black “Hans & René” wordmark over or beside a warm yellow circular sun/disc. On desktop it sits centrally between two groups of navigation links. On mobile it moves left of centre between the menu and account/search controls.

The logo is distinctive, but the current header gives it limited breathing room and relies on a dense ten-item navigation at desktop widths.

### Typography

Observed font families include:

- **Recoleta** for display/headline moments;
- **Founder's Grotesk** for selected brand/editorial elements;
- **Poppins** as the dominant body and UI font;
- **Plus Jakarta Sans**, Roboto and Roboto Slab in smaller pockets/plugin output.

The homepage hero uses Recoleta at approximately 40 px and 700 weight at the inspected breakpoints. The combination can feel distinctive, but the site currently loads and uses too many type families. A premium rebuild should reduce this to a deliberate two-family system with a tightly defined scale.

### Colour palette observed

- White `#FFFFFF` — main canvas.
- Near-black `#1C1C1C`, black `#000000` and dark grey `#333333` — type and controls.
- Pale blue `#D9EAED` and nearby blue-greys — recurring section backgrounds.
- Brighter blue accents around `#82D6F0` and `#7CC5DB`.
- Peach/coral `#EEA287` — product/category accents.
- Warm yellow — logo disc and brand accent.
- Mid/light greys `#999999`, `#CCCCCC`, `#EEEEEE` — secondary text, borders and states.

The palette is friendly and recognisable. It needs stronger rules for contrast, proportions and premium materiality. The rebuild can retain yellow, pale blue and peach while using richer neutrals, more intentional whitespace and fewer arbitrary greys.

### Imagery

The site relies on product photography, lifestyle/editorial scenes, store/location imagery and founder/brand storytelling images. Catalogue images commonly use square 684×684 assets; several products use 684×855 portrait assets. The homepage also includes category photography and a 16-image fondant-cake gallery.

Observed problems:

- A noticeable number of images have empty alt text, including meaningful product and story imagery.
- Lazy-loading placeholders can remain visible for a moment as tiny theme assets.
- Hero imagery can appear as a large blank/washed area before it settles.
- Catalogue crops are not always consistent across product types.

### Motion and interaction

- Autoplay/looping hero carousel with four messages.
- Product quick-view overlays.
- Product carousels and review carousel.
- Mobile drawer navigation.
- Search overlay/bar.
- Side-cart floating control.
- Popup form for review submission.
- Accordion-style FAQs.

The site has motion but not a distinctive motion language. The redesign should use motion sparingly for appetite and polish: restrained image reveals, carousel transitions, hover depth, cart feedback and page transitions that do not compromise speed or accessibility.

## 4. Global information architecture

### Desktop primary navigation

Left of logo:

1. Gelato
2. Cakes
3. Treats
4. Loaves
5. Events
6. Merch

Right of logo:

7. Locate Us
8. Gift Card
9. Our Story
10. Shop
11. Search icon
12. Account icon

Mobile uses a hamburger, logo, search and account control. The page source contains repeated desktop/mobile header structures, which produces duplicated navigation in the accessibility tree.

### Footer

The footer contains a newsletter form and three link groups:

- **Company/help:** Home, Our Story, Events, Store Locator, Contact Us, Careers, FAQs, Gallery.
- **Shopping:** Gelato & Sorbet, Cakes, Loaves, Pastries, Treats, Cupcakes, Merchandise, Shop, Account, Cart.
- **Legal:** Privacy Policy, Cookie Policy, Returns & Refund, Terms & Conditions.

The footer also repeats the mission and vision on the homepage. Newsletter fields are not clearly labelled in the accessibility tree.

### Recommended future top-level model

The current catalogue-first navigation is understandable but crowded. A stronger future model is:

- Shop (mega-menu by product family, occasion and availability)
- Gelato & Sorbet
- Cakes & Celebrations
- Events & Catering
- Visit Us
- Our Story
- Utility: search, account, cart

Treats, loaves, pastries, cupcakes, gifting and merchandise can live inside Shop without each competing for top-level space.

## 5. Homepage: complete content and structure

### Header

Logo, ten navigation destinations, search and account. The side-cart control floats at the lower right.

### Hero carousel

Four campaigns:

1. **We are the connoisseurs of the sweet life**  
   “Craving creamy gelato, a handcrafted cake, or something flaky and fresh from our bakery? We’re here to sweeten your day!”  
   CTA: Shop Cakes.
2. **Cone-fessions of a sweet tooth**  
   “Silky, creamy, and swirled with magic, our gelato and sorbet don’t just cool cravings, they melt worries.”  
   CTA: Shop Gelato.
3. **Life’s too short for boring loaves**  
   “Soft, golden, and oh-so-comforting, our loaves are the kind of company you never want to leave.”  
   CTA: Shop Loaves.
4. **Happiness comes in bite sizes**  
   “From cookies that crumble just right to brownies that melt your heart, we’ve packed big smiles into little treats.”  
   CTA: Shop Sweet Treats.

At desktop the hero is approximately 700 px tall below a 98.5 px header. At 390 px mobile the hero becomes a tall image-led composition with the text, CTA and product image stacked effectively. There is no true page H1; the hero messages are H2 elements and duplicated carousel slides remain in the DOM.

### Featured products

Eyebrow: “Crave It. Taste It. Love It.”  
Heading: “Treats worth obsessing over.”

The live content included Salted Caramel cupcake, Carrot Cake, Hazelnut gelato, Burnt Basque Cheesecake, Carrot Loaf, Tiramisu Cake, Strawberry Cheesecake cupcake, Kids Special Gelato, White Chocolate Caramel Cookies gelato, Sweet Potato Chips and Plantain Chips. Cards mix “In stores,” “Order on WhatsApp,” Quick View, price ranges and out-of-stock badges.

### Category shortcuts

Six image-led links: Gelato, Cupcakes, Pastries, Cakes, Loaves and Treats, followed by “Shop all items.”

### Store locator promotion

Eyebrow: “LOCATE US.”  
Heading: “Find the nearest outlet to you.”  
Copy explains that the locator covers gelato, pastries and freshly baked treats. CTA: Get directions.

### Reviews

Eyebrow: “THE CHATTER AROUND TOWN.”  
Heading: “Customer reviews.”

Six testimonials:

- “Addictive” — “Every time I go to Hans & René, they say to me see you tomorrow, and of course they see me.” — @Saf iyyaIhsan
- “So yum!” — “Brah, the brownies from Hans & René >>> So yum!” — @iamrenike
- “Dangerously good” — “The passion fruit gelato from Hans & René is dangerously good” — @TukeMorgan
- “Those pies...” — “I’ve never had Gelato from Hans & René but those pies? Those buttery, flakey rich tasting pies? Wheeew!” — @notralia
- “Ten out of ten” — “Hans & René’s jam donut. 10/10. No notes.” — @OlaCoker
- “Problem solver” — “Hans & René’s gelato can solve all my problems” — @moe_yinoluwa

CTA: Drop your reviews, opening a popup.

### Story teaser

Eyebrow: “THE INSIDE SCOOP.”  
Heading: “Our story — perhaps our best kept secret.”  
Summary introduces founder Mrs. Tayo Bolodeoku (“Mrs. B”), the 2010 kitchen origin and baking as a source of joy during a difficult period. CTA: “The full gist.”

### Mission, vision and newsletter

Mission and vision repeat here, followed by newsletter name/email capture and the global footer.

### Homepage assessment

The content ingredients are strong, but the sequence is catalogue-heavy and does not fully build desire or trust before selling. A premium version should make the hero a decisive brand statement, introduce signature ranges through editorial art direction, explain how/where ordering works, feature a concise founder proof point, present locations intelligently, and use richer social proof than an isolated quote carousel.

## 6. Unique content pages

### Our Story

The most valuable brand page. It covers Mrs. B's personal entry into baking, encouragement from friends/family, the ambition to create the first “Made in Nigeria” gelateria, training at Carpigiani Gelato University in Italy, pastry qualification at Le Cordon Bleu, the May 2015 first gelateria, current team/outlet scale, mission, vision and innovation philosophy.

Key language worth preserving includes “Made in Nigeria Gelateria,” “Connoisseurs of the Sweet Life,” “We take risks. We dream big. We act fast,” and the aspiration that customers in Italy might ask for Hans & René.

### Events

Lead-generation page with:

- “Planning an Event? Let’s Sweeten It Up.”
- Email and first-name form to receive the events menu.
- Consent language covering updates, offers, news, events/promotions and unsubscribe rights.
- Store locator promotion.

The FAQ expands the offer to gelato, plated desserts, sweet treats, cotton candy, hot dogs, popcorn, soft serve and slush. Contact details shown elsewhere: events@hansandrene.com, WhatsApp +234 909 163 5707 and phone 08184287617.

### Contact Us

Form fields: First Name, Last Name, Phone, Email, Subject and Message/Enquiry. Supporting cards link to Shop, Careers and Events, followed by store locator promotion. No prominent general phone, email, response-time expectation or customer-service hours are visible in the body.

### Careers

“Join Our Sweet Squad” and “No job openings available.” The current empty state does not provide employer-brand content, culture, benefits, talent-community signup or speculative application option.

### Gallery

“Sweetness in Pictures / Our Gallery,” with 16 linked fondant-cake images. It behaves like a lightbox gallery but offers little context, categorisation, occasion inspiration or conversion path.

### Blog

Intro promises recipes, decorating tips and stories, but no visible posts are present. It ends with the shared FAQ promotion. This is currently an empty editorial promise rather than an active content channel.

### FAQs

Twenty-two questions cover products, outlets, delivery, whole/custom cakes, cake pickup, payments, opening hours, bulk pastries, events, allergens and store photography. Important operational statements include:

- Delivery is described as Lagos only and selected Island locations only.
- Whole cakes are pickup-only from the Victoria Island bakery; vehicle pickup is recommended over dispatch riders.
- Outlets accept transfer and POS, not cash.
- Products may contain dairy, nuts, eggs, gluten, peanuts, sesame, soy, wheat and dried fruits; facilities are not nut-free.
- Event catering includes gelato, desserts and additional concessions.

This content is valuable but should become context-sensitive help throughout product, cart, event and location journeys.

### Legal pages

All are effective June 2025:

- **Privacy:** personal/technical data collected, uses, limited sharing, security, rights, retention, external links and updates.
- **Cookies:** essential, performance, functional and marketing cookies; browser-level management. The live experience did not present a clearly observed granular cookie preference centre during the audit.
- **Returns & Refunds:** perishable goods generally non-returnable; damaged/incorrect/spoiled products can qualify; cancellations within two hours; issues reported within 24 hours; approved refunds in 5–7 business days.
- **Terms:** 18+ ordering, online/phone orders, online payment and eligible cash on delivery, Lagos/Abuja delivery and pickup, custom/bulk orders, promotions, IP, allergens, liability, conduct and Nigerian law.

Several legal-page phone fields are empty. The Terms statement about cash on delivery and Lagos/Abuja delivery conflicts with the FAQ's no-cash and selected-Lagos-Island delivery statements.

### Transaction and account pages

- Account, Cart, Checkout and Shop are shortcode/template-driven and have little or no editor content.
- Payment Failed: “Oops! Something went wrong... Please try again.”
- Thank You: “Thank you, we've received your order! Please check your email.”
- Communication Preferences contains an AutomateWoo shortcode.
- Customer Dashboard editor content includes welcome copy, date, logout, cart/orders/billing/settings, transactions, gift card promotion and six category shortcuts. Live anonymous access returned homepage content/title rather than a clear sign-in state.
- Advent Calendar 2026 is indexed but has no editor content or meta description.

## 7. Store and location content

The site has two overlapping location experiences: `/store-locator/` uses an interactive locator plugin, while `/store-map-locator/` presents static outlet cards.

Static page inventory:

| Outlet | Address | Hours | Phone |
|---|---|---|---|
| Radisson Blu Anchorage Hotel | Ozumba Mbadiwe Ave, Victoria Island, Lagos | Weekdays 10am–8pm; weekends/public holidays 10am–9pm | 0701 022 2222 |
| Lennox Mall | Admiralty Way, Lekki Phase 1, Lagos | Weekdays 10am–8pm; weekends/public holidays 10am–9pm | 0901 222 2534 |
| Glover Retail | Glover Road, off Alfred Rewane Road, Ikoyi, Lagos | Weekdays 10am–8pm; weekends/public holidays 10am–9pm | 0817 945 8520 |
| Upbeat Centre | Admiralty Road, Lekki Phase 1, Lagos | Tue–Fri 11am–7pm; weekends/public holidays 11am–8pm | 0909 162 1851 |
| Bakery (pickup only) | 2 Abimbola Awoniyi Close, Victoria Island, Lagos | Weekdays 8:30am–6pm; weekends/public holidays 10am–3pm | 0808 777 3333 |
| Ikeja GRA | 58c Isaac John St, Ikeja GRA, Lagos | Tue–Fri 11am–7pm; weekends/public holidays 11am–8pm | 0818 351 6297 |
| Abuja | 75 Aminu Kano Crescent, Wuse 2, inside Delizz Supermarket complex | Daily/public holidays 11am–9pm | 0809 294 9123 |
| Lagos curbside pickup and delivery | No customer-facing street address shown | Daily 10am–6pm | 0904 443 5286 |

The FAQ lists different phone numbers for Radisson and Lennox and summarises some hours differently. All outlet data should move to one structured source feeding location pages, FAQs, schema, footer and checkout eligibility.

## 8. Commerce and catalogue model

### Catalogue summary

- 180 live products returned by the WooCommerce Store API.
- 139 simple products, 40 variable products and 1 gift-card product.
- 167 in stock and 13 out of stock at the audit time.
- 41 products have selectable options.
- No product reviews are recorded in WooCommerce despite a testimonial carousel elsewhere.
- 179 products have short descriptions, but none exposes a full long description through the Store API.
- Observed price range: ₦500 to ₦95,000 at base-price level; variable cakes can display higher configured ranges on the storefront.
- Common options: Scoop Size, Cake Size, Cupcake Type, Cupcake Box Size, T-shirt Size, Flavour and pastry size/type.

### Category and product inventory

The same product can belong to more than one category, so category totals exceed 180.

#### Gelato — 35

5 Mini Scoops; Banofee; Biscuit; Black Forest; Cherry Amarena; Chocolate Brownie; Coffee; Cookie Monster; Cookies & Cream; Crème Brûlée; Ferrero Rocher; Gelato Tubs (1 pint); Hazelnut; Honeycomb; Kids Special Gelato; Malted Milk; Mascarpone & Figs; Milky Bar; Nocciolatte; Nutella; Pistachio; Red Velvet Cheesecake; Risky Whisky; Salted Caramel; Salted Caramel Popcorn; Snickerdoodle; Stracciatella; Strawberry Cheesecake; Tiramisu; Unicorn Gelato; Vanilla; Vegan Vanilla; White Chocolate Caramel Cookies; White Chocolate Stracciatella; Yoghurt Forest.

Most scoops have “1 Regular Scoop” and “5 Mini Scoops” options and a ₦4,000 displayed base price. Vegan Vanilla is ₦5,000, 5 Mini Scoops ₦6,800 and pint tubs ₦19,500.

#### Sorbet — 15

5 Mini Scoops; Agbalumo; Fruit of the Forest; Gelato Tubs (1 pint); Green Apple; Green Apple Kiwi; Lemon; Mango; Passion Fruit; Pineapple; Pink Grapefruit; Raspberry; Strawberry; Watermelon; Zobo.

Most scoops display ₦4,000 and share scoop-size options.

#### Alcohol-infused — 3

Black Forest; Risky Whisky; Tiramisu. Each is also classified under Gelato, displays ₦4,000 and carries “CONTAINS ALCOHOL” in category presentation.

#### Cakes — 24

Alice in Chocolate Land; Banana Pecan; Banana Speculoos; Berry Chantilly; Berry Medley Cheesecake; Black Forest; Burnt Basque Cheesecake; Carrot Cake; Chocolate Decadence; Chocolate Mocha; Coconut Raspberry; Golden Oreo; Joy Cake Jars; Lemon Raspberry; Malty Magic; Nutty Chocolate Cake; Peanut Butter & Jelly; Pistachio Raspberry; Red Velvet Cheesecake; Red Velvet Oreo; Strawberry Champagne; Swalty Cake; Tiramisu Cake; Victoria Sponge Cake.

Most whole cakes support 6-, 8- and 10-inch sizes plus a cake-slice option and use WhatsApp ordering from catalogue cards. Base prices observed range from ₦60,000 to ₦95,000 for most whole cakes; Burnt Basque displays a ₦7,500 slice/base value. A separate uncategorised “Build Your Cake” product is priced at ₦0 until configured.

#### Cake Slices — 1

Cake Slices, starting at ₦6,500, with flavour selection including Burnt Basque Cheesecake, Berry Medley Cheesecake, Red Velvet Cheesecake, Banana Pecan and more.

#### Cupcakes — 14

Black Forest; Blueberry; Champagne Strawberry; Chocolate; Lemon Meringue; Marble; Mocha; Raspberry Coconut; Red Velvet; Salted Caramel; Strawberry Cheesecake; Vanilla; Vanilla Lemon; Vanilla Strawberry.

Options include with customization/icing/without icing and box sizes of 1, 4, 6, 12 and 24. Base prices observed: ₦2,200–₦3,200.

#### Loaves — 5

Banana, Carrot, Lemon and Marble Loaves at ₦15,500; Vanilla Loaf at ₦13,500.

#### Pastries — 10

Beef Pie; Bologna Pie; Brownie; Chicken Pie; Chocolate Filled Doughnut; Glazed Doughnuts; Lemon Curd Jam Filled Doughnut; Raspberry Jam-Filled Doughnut; Special Glazed Doughnuts; Strawberry Jam-Filled Doughnut.

Observed base prices: ₦3,000–₦4,500. Four doughnut products were out of stock. Beef and chicken pies include mini/regular size options; special glazed doughnuts include flavour options.

#### Treats — 18

Apple Crumble; Cassava Crisps; Chocolate Chip Cookie; Coconut Lemon Poppyseed Cookie; Fruit and Nuts Granola; Hazelnut Chip Cookie; Joy Cake Jars; Knotty by Nature; Lagos to Dubai; Malva Pudding; Overnight Oats; Plantain Chips; Sticky Toffee Pudding; Sweet Potato Chips; Too Floss to Handle; Triple Chocolate Chip Cookie; Ultimate Cookie; White Cranberry Cookie.

Nine were out of stock at audit time: Cassava Crisps, Coconut Lemon Poppyseed Cookie, Hazelnut Chip Cookie, Knotty by Nature, Lagos to Dubai, Plantain Chips, Too Floss to Handle, Ultimate Cookie and White Cranberry Cookie.

#### Merchandise — 23

Anything but Vanilla Tee; Aprons; Ayedun Round Tray; Bottle (Ayedun); Bucket Hat; Cable Tidy; Checkers Tray; Custom Art Tees; Flip Flops; “Gelato, cake, fun and good times” tee; Jibbitz; Journal; Key Holder; La Dolce Vita Tees; Let Me Try That Too Tee; Luggage Tag; Our Signature Tote; Reversible Bucket Hat; Sweet Tooth Tees; The Gelateria Tee; The Spiral Tote; Umbrella; Wavy Tray.

Observed prices span ₦500–₦95,000. Seven apparel products expose T-shirt sizing.

#### Christmas — 36

Alice in Chocolateland; Apple Pecan Cobbler; Banana Pecan; Banana Pecan Cake; Berry Crumble; Big Gingerbread Man; Brownie Selection Box; Brownie Stack Slice; Caribbean Rum; Carrot Cake; Cherry & Almond Tart; Chocolate Brownie; Chocolate Caramel; Chocolate Decadence; Chocolate Pistachio; Cinnamon Swirl; Cupcakes (Box of 12); Filo Apple Pie; Fruit Cake; Gingerbread Loaf; Jammy Dodger Cheesecake; Lemon; Lemon Blueberry Crumble; Malted Chocolate; Malva Pudding; Marble; Mince Pie (6); Mixed Berry Cheesecake; Mulled Wine; Orange Poppyseed; Red Velvet Cheesecake; Sticky Toffee; Strawberry Shortcake; Cookie Tin of Mini Cookies; Tiramisu; Vanilla.

This is a seasonal range but remains indexed and fully represented in November 2026. Prices observed span ₦5,000–₦70,000.

#### Uncategorised utilities — 2

- Gift Card: WooCommerce gift-card product, ₦5,000 base amount.
- Build Your Cake: variable/configurator product with a ₦0 base until selections are made.

### Product-card and ordering states

Product cards can show Quick View, category, product name, base price or range, Out badge, In Stores, Order on WhatsApp and direct add/select actions. The mixture communicates real operational differences but lacks a single explanatory system.

The rebuild needs explicit fulfilment badges such as “Order online,” “Bakery pickup,” “Available in gelaterias,” “WhatsApp consultation,” “Delivery eligible” and “Pre-order required,” each driven by structured product data.

### Product detail template

Current WooCommerce pages generally provide image gallery, name, category, short description, price, option selectors, stock/action state, cart or WhatsApp action and related products. The lack of substantial long descriptions means pages miss opportunities for tasting notes, ingredients, allergens, serving size, storage, lead time, pickup rules and product storytelling.

## 9. User journeys and conversion assessment

### Browse and buy

The catalogue is broad but hard to scan conceptually. Users must understand category boundaries, availability states and fulfilment rules while seeing repetitive grids. Filters, dietary signals, flavour profiles, occasion browsing and location availability are limited or absent.

### Cake ordering

Cake cards often route to WhatsApp, while other products use WooCommerce. This can be appropriate for consultation-heavy orders, but the transition needs clearer expectations: response time, lead time, size guide, serving count, design/customisation process, pickup rules and deposit/payment process.

### Gelato ordering

Gelato often appears as “In stores,” yet scoop sizes and prices are configured as product options. The site should clarify whether users are browsing a menu, checking a specific store, ordering pickup, or ordering delivery.

### Find a store

Store discovery is prominent, but duplicate locator pages and inconsistent information reduce trust. A premium locator should support city/area, open-now, services, directions, call/WhatsApp, outlet imagery, accessibility/parking notes and product availability.

### Events

The current email-gated menu captures leads but withholds useful qualification information. A better journey should show event formats, guest-count ranges, sample setups, service areas, gallery/case studies, lead times and a proper enquiry form before or alongside menu download.

### Account and checkout

Account, cart and checkout are visually and semantically template-driven. Checkout should surface delivery/pickup eligibility before payment, prevent impossible fulfilment combinations, clarify address coverage and retain the brand's premium tone without distracting from completion.

## 10. Responsive behaviour

### Desktop

- The centred-logo split navigation is attractive in principle but dense.
- The inspected header height was about 98.5 px.
- Hero text occupies a fixed-width left column while the image fills the composition.
- On initial load the hero can show excessive white/washed space before visual assets settle.
- Large catalogue grids create long pages and repeated interaction patterns.

### Mobile

- At 390×844 the hamburger/logo/search/account pattern works and no horizontal document overflow was detected.
- The hero becomes visually compelling and product-led.
- Hero headings remain around 40 px, which is bold but can produce three-line wraps.
- The floating side-cart partially competes with content at the lower right.
- Duplicate hidden header and carousel content remains discoverable in accessibility/DOM inspection.
- Long product/category pages place heavy cognitive and performance demands on mobile users.

## 11. Accessibility review

This was a targeted inspection, not a formal WCAG conformance audit.

### Issues observed

- Homepage has no H1; 8 of 35 indexed standard pages had no H1.
- Multiple carousel copies of hero headings remain in the DOM.
- Many meaningful images have empty alt attributes; other images use inconsistent product alt text.
- Newsletter fields were exposed as unnamed text fields in the accessibility tree.
- Some icon-only links have no useful accessible name.
- Hidden desktop/mobile navigation duplicates appear in the accessibility representation.
- Very pale grey hero body copy on light imagery can have insufficient contrast.
- Carousels require pause, focus, keyboard, reduced-motion and announcement behaviour to be verified.
- Quick View and popup flows need focus trapping and return-focus verification.
- Product state is sometimes communicated with terse text such as “Out.”
- Location/plugin controls expose awkward labels such as “Locations: 0,” “Gelateria Direction” and duplicated direction controls.

### Rebuild requirements

Target WCAG 2.2 AA: semantic landmarks, one clear H1, logical heading order, keyboard-complete menus/modals/carousels, visible focus, reduced motion, labelled fields, useful image alternatives, status announcements, 4.5:1 body-text contrast and accessible product option/error handling.

## 12. SEO and content quality

### Positive signals

- Descriptive titles and meta descriptions exist on almost all main pages.
- Canonicals are present.
- Product and category URLs are readable.
- Rank Math generates XML sitemaps.
- Local, product and founder content provide strong search foundations.
- Category titles target intent such as gelato, cupcakes, pastries and cakes in Nigeria/Lagos.

### Problems

- 8 of 35 standard pages have no H1: homepage, Advent Calendar, Account, Communication Preferences, Store Locator, Customer Dashboard, Checkout and Cart.
- Advent Calendar 2026 has no meta description or visible editor content.
- Blog has no articles despite an indexed landing page.
- Duplicate/overlapping pages exist for static locator vs plugin locator, marketing category pages vs product-category archives, and all/gelato/sorbet variants.
- Internal content types are publicly sitemapped: 24 blocks, 2 product layouts and 3 order-status entries in addition to pages/products/categories.
- `/customer-dashboard/` returned homepage markup to an anonymous request, creating confusing title/content/canonical behaviour.
- Seasonal Christmas content can remain indexed outside the active campaign window without an archival strategy.
- Product pages rely almost entirely on short descriptions and have no long-form body content.
- Copy uses both “Hans & Rene” and “Hans & René.” “Gelateria,” outlet names and product naming/capitalisation also vary.
- Operational contradictions harm trust and can produce inaccurate search snippets.

### Content model needed

Create structured content types for Product, Product Family, Flavour, Dietary/Allergen Data, Fulfilment Method, Occasion, Outlet, Event Package, Testimonial, Article and Campaign. One authoritative field should feed every place a fact appears.

## 13. Performance and technical observations

### Stack detected

- WordPress with WooCommerce.
- Elementor page builder.
- Molla parent theme plus Molla child theme.
- Rank Math SEO sitemap generation.
- Cloudflare in front of the origin.
- Agile Store Locator.
- Ajax product search.
- WooCommerce side cart and popup notices.
- YITH advanced product options.
- Additional split-order and layout/plugin assets.
- AutomateWoo communication preferences.

The source exposes WordPress 7.1.4 and Elementor 4.4.0 generator metadata at the time of review.

### Sampled document weight and response indicators

Across the 35 page-sitemap URLs:

- Average HTML response: approximately 182 KB before CSS, JavaScript, fonts or images.
- Average script tags: 88.
- Average linked stylesheets: about 45.
- Largest sampled HTML: Gelato & Sorbet at approximately 312 KB.
- Direct repeated-request average completion time from the audit environment: about 6.3 seconds. This is an indicative network/origin observation, not a controlled Core Web Vitals test.
- Homepage response used `cache-control: max-age=3, must-revalidate`; Cloudflare reported a dynamic cache result.

### Technical implications

- Plugin and builder asset accumulation creates high parse, evaluation and CSS costs.
- Repeated hidden components inflate the DOM and accessibility tree.
- Loading many catalogue items and alternate product images on one page increases image/network pressure.
- Four custom Founder's Grotesk styles plus Recoleta, Poppins, Roboto, Roboto Slab and Plus Jakarta Sans are referenced across the system, increasing font complexity.
- Version generator tags and public internal-content sitemaps disclose unnecessary implementation detail.
- No Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy or Permissions-Policy header was observed in the sampled homepage response. This should be verified and addressed at infrastructure level.
- Public WooCommerce and WordPress APIs expose the catalogue and editor content. This is useful for a headless rebuild but should be intentionally governed.

## 14. Content inconsistencies to resolve before migration

1. **Delivery geography:** FAQ says Lagos only/selected Island areas; Terms says Lagos and Abuja.
2. **Cash:** FAQ says no cash, only transfers/POS; Terms says cash on delivery for eligible locations.
3. **Outlet phones:** Radisson and Lennox numbers differ between FAQ and static store page.
4. **Opening hours:** page and FAQ use different grouping/wording; confirm Mondays for Upbeat/Ikeja.
5. **Outlet count:** story says six Lagos and one Abuja; static inventory also lists a bakery and curbside operation. Define what counts as an outlet.
6. **General phone fields:** blank in Privacy, Cookie, Returns and Terms contact sections.
7. **Delivery vs pickup products:** make rules explicit by SKU/product family.
8. **Cake slice pricing:** cake variants, dedicated Cake Slices product and whole-cake product base prices need a consistent presentation.
9. **Product naming:** examples include Crème/Creme Brulee, Cake/Cake Jars, Champagne Strawberry/Strawberry Champagne, and duplicated seasonal/core cake names.
10. **Brand spelling:** standardise “Hans & René” including accented René.
11. **Store locator URL:** choose one canonical store experience.
12. **Events contacts:** consolidate email, WhatsApp and call numbers in one managed record.
13. **Founder timeline:** homepage says brand born in 2010; story says first gelateria opened May 2015. Present both clearly as kitchen origin vs retail launch.
14. **Product stock and merchandising:** decide whether out-of-stock items remain visible, support waitlists, or are seasonally archived.
15. **Christmas and Advent:** define publish, prelaunch, active and archive states with indexation rules.

## 15. Redesign opportunity

### Desired experience principles

1. **Editorial appetite:** fewer generic grids; larger, art-directed product stories and texture-rich photography.
2. **Premium clarity:** luxurious does not mean vague. Prices, lead times, allergens, store availability and fulfilment should be immediate.
3. **Joy with restraint:** retain wit while using calmer layouts, disciplined typography and purposeful motion.
4. **Made-in-Nigeria confidence:** elevate local flavours, founder expertise and African ambition as central differentiators.
5. **One commerce language:** every product clearly explains how it can be obtained.
6. **Local intelligence:** location, pickup and delivery context should adapt the shopping experience.
7. **Fast by design:** optimise images, fonts, routes and catalogue loading from the architecture upward.

### Recommended high-level page set

- Home
- Shop landing
- Product-family landing pages
- Search/results with filters
- Product detail
- Cakes & Celebrations hub / cake builder
- Events & Catering
- Gift Cards
- Visit Us / outlet detail
- Our Story
- Journal/Inspiration, only if there is a real publishing plan
- Gallery/Occasions integrated into conversion journeys
- Help centre / FAQ
- Contact
- Account, cart, checkout and order states
- Careers with meaningful evergreen employer content
- Legal and communication preferences
- Seasonal campaign template with archive rules

### Homepage direction

A stronger premium homepage could follow this narrative:

1. Singular brand statement and current signature campaign.
2. Shop by craving or occasion.
3. Signature gelato/flavour story.
4. Cake and celebration service.
5. “Made in Nigeria” founder/craft proof.
6. Product/editorial feature grid with clear fulfilment.
7. Events and catering showcase.
8. Smart nearest-outlet module.
9. Social proof, press or community content.
10. Newsletter with a compelling value exchange.

## 16. Rebuild content checklist

### Preserve and migrate

- Logo assets and approved brand marks.
- Founder story, training credentials, mission, vision and innovation language.
- The strongest homepage campaign copy and testimonials.
- All approved product records, images, categories, attributes, prices and stock logic.
- All outlet data after verification.
- FAQ and allergen information after operational/legal review.
- Events menu, event imagery, package details and contacts.
- Gallery imagery with new captions and alt text.
- Legal policies after conflict resolution and counsel review.
- Existing customer/account/order data through a secure migration plan.

### Create or improve

- Full product descriptions, tasting notes, ingredients/allergens, serving guidance, storage and lead times.
- Structured fulfilment and location availability.
- Cake size/serving guide and custom-order workflow.
- Event case studies, package overview and qualification form.
- Outlet photography, services, accessibility and “open now” data.
- Editorial image standards and crop rules.
- SEO redirect map across duplicate and retired routes.
- Accessibility-ready copy, labels, alt text and error messages.
- Empty, loading, out-of-stock, unavailable-location and failed-payment states.
- Consent/cookie preference system and cleaned-up communication preferences.

## 17. Audit scope and source notes

This analysis combined:

- visual inspection at desktop and mobile viewports;
- accessibility-tree and rendered DOM inspection;
- all 35 URLs in the page sitemap;
- 12 product categories;
- 180 WooCommerce Store API products;
- WordPress editor content for all public pages;
- page titles, descriptions, canonical tags, headings, scripts, stylesheets and image counts;
- robots.txt and sitemap index review;
- representative storefront, product, account, location, form and legal flows.

The sitemap index contained 35 pages, 24 reusable blocks, 2 product-layout entries, 181 product-sitemap URLs (including the Shop URL), 3 order-status entries and 12 product categories. Dynamic logged-in behaviour, completed payments, actual order fulfilment, form delivery, email automation, analytics accuracy and private admin workflows were not exercised.

---

This document should be treated as the baseline for the next phase: content validation, sitemap decisions, design direction and technical architecture.
