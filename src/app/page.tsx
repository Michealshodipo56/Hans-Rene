import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Arrow } from "@/components/icons";
import { SunJourney } from "@/components/sun-journey";
import { collections, store } from "@/lib/design";
import { FeaturedDesserts } from "@/components/featured-desserts";
import { BrandStory } from "@/components/brand-story";
import { Celebrations } from "@/components/celebrations";
import { StoreDiscovery } from "@/components/store-discovery";
import { NarrativeMotion } from "@/components/narrative-motion";

function ProductImage({
  name,
  alt,
  hero = false,
}: {
  name: string;
  alt: string;
  hero?: boolean;
}) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`/images/${name}-400.avif 400w, /images/${name}-640.avif 640w, /images/${name}-800.avif 800w`}
        sizes={hero ? "(max-width: 600px) 82vw, 400px" : "240px"}
      />
      <img
        src={`/images/${name}-800.webp`}
        srcSet={`/images/${name}-400.webp 400w, /images/${name}-640.webp 640w, /images/${name}-800.webp 800w`}
        sizes={hero ? "(max-width: 600px) 82vw, 400px" : "240px"}
        width="800"
        height="800"
        alt={alt}
        fetchPriority={hero ? "high" : "auto"}
        loading={hero ? "eager" : "lazy"}
      />
    </picture>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <div className="opening-sequence">
          <section className="hero page-gutter" aria-labelledby="hero-title">
            <SunJourney />
            <div className="hero-heading">
              <p className="eyebrow hero-eyebrow">
                GELATO, CAKES & LITTLE MOMENTS OF JOY
              </p>
              <h1 id="hero-title">
                <span>A little sunshine.</span>
                <span>
                  A lot of <em>sweetness.</em>
                </span>
              </h1>
            </div>
            <div className="hero-intro">
              <p>
                Handcrafted gelato, cakes & sweet treats.
                <br />
                Made in Nigeria. Made to make your day.
              </p>
              <a className="button button-yellow" href="#collection">
                Explore the collection <Arrow />
              </a>
            </div>
            <div className="dessert-stage">
              <a
                className="support-dessert cake-dessert"
                href={store + "product/carrot-cake/"}
              >
                <div className="dessert-frame">
                  <picture>
                    <source
                      media="(max-width: 767px)"
                      srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                    />
                    <source
                      type="image/avif"
                      srcSet="/images/cake-400.avif 400w, /images/cake-800.avif 800w"
                      sizes="240px"
                    />
                    <img
                      src="/images/cake-400.webp"
                      width="800"
                      height="800"
                      alt="Carrot Cake with cream cheese frosting and delicate carrot curls"
                      loading="lazy"
                    />
                  </picture>
                </div>
                <span className="dessert-caption">
                  <span>Something to celebrate.</span>
                  <Arrow diagonal />
                </span>
                <span className="product-caption">
                  CARROT CAKE · FROM ₦75,000
                </span>
              </a>
              <a className="hero-product" href={store + "product/pistachio/"}>
                <div className="main-photo">
                  <ProductImage
                    name="pistachio"
                    alt="Pistachio Gelato on a cone"
                    hero
                  />
                  <span className="photo-index" aria-hidden="true">
                    01 / THE GOOD STUFF
                  </span>
                </div>
                <div className="hero-product-caption">
                  <span>
                    Pistachio Gelato{" "}
                    <small>Nutty. Creamy. Rather dreamy. · ₦4,000</small>
                  </span>
                  <span className="product-arrow">
                    <Arrow diagonal />
                  </span>
                </div>
              </a>
              <a
                className="support-dessert cupcake-dessert"
                href={store + "product/salted-caramel-cupcake/"}
              >
                <div className="dessert-frame">
                  <picture>
                    <source
                      media="(max-width: 767px)"
                      srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                    />
                    <source
                      type="image/avif"
                      srcSet="/images/cupcake-400.avif 400w, /images/cupcake-800.avif 800w"
                      sizes="200px"
                    />
                    <img
                      src="/images/cupcake-400.webp"
                      width="800"
                      height="800"
                      alt="Salted Caramel cupcake with rich chocolate icing"
                      loading="lazy"
                    />
                  </picture>
                </div>
                <span className="dessert-caption">
                  <span>A small, sweet escape.</span>
                  <Arrow diagonal />
                </span>
                <span className="product-caption">SALTED CARAMEL · ₦2,500</span>
              </a>
              <span className="stage-note">A taste of the sweet life.</span>
            </div>
            <div className="hero-baseline">
              <span>
                EST. 2010 <i /> LAGOS & ABUJA
              </span>
              <a href="#collection">
                FOLLOW YOUR CRAVING <span>↓</span>
              </a>
              <span>CRAFTED WITH CARE. SHARED WITH JOY.</span>
            </div>
          </section>
          <section
            id="collection"
            className="collection-intro page-gutter"
            aria-labelledby="collection-title"
          >
            <div className="collection-heading">
              <div>
                <p className="eyebrow">THE TASTING COUNTER</p>
                <h2 id="collection-title">
                  What are you
                  <br />
                  in the mood for?
                </h2>
              </div>
              <div className="collection-aside">
                <div
                  id="sun-end"
                  className="sun-destination"
                  aria-hidden="true"
                />
                <p>
                  Follow a craving.
                  <br />
                  Find a new favourite.
                </p>
              </div>
            </div>
            <nav
              className="collection-links"
              aria-label="Browse collections on the official store"
            >
              {collections.map((c, i) => (
                <a
                  key={c.name}
                  href={store + c.href}
                  style={
                    { "--collection-surface": c.color } as React.CSSProperties
                  }
                >
                  <span className="collection-number">0{i + 1}</span>
                  <span className="collection-name">{c.name}</span>
                  <Arrow diagonal />
                  <span className="collection-note">{c.note}</span>
                </a>
              ))}
            </nav>
            <p className="collection-store-note">
              Explore the collections in our official shop <Arrow diagonal />
            </p>
          </section>
        </div>
        <div id="narrative">
          <NarrativeMotion />
          <FeaturedDesserts />
          <BrandStory />
          <Celebrations />
          <StoreDiscovery />
        </div>
      </main>
      <Footer />
    </>
  );
}
