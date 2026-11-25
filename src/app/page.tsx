import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DessertHero } from "@/components/dessert-hero";
import { CollectionExplorer } from "@/components/collection-explorer";
import { FeaturedDesserts } from "@/components/featured-desserts";
import { BrandStory } from "@/components/brand-story";
import { Celebrations } from "@/components/celebrations";
import { StoreDiscovery } from "@/components/store-discovery";
import { NarrativeMotion } from "@/components/narrative-motion";
import { HydrateWhenVisible } from "@/components/hydrate-when-visible";
export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/shared-gelato-800.avif"
        imageSrcSet="/images/shared-gelato-400.avif 400w, /images/shared-gelato-800.avif 800w"
        imageSizes="(max-width: 767px) 65vw, 480px"
        fetchPriority="high"
        type="image/avif"
      />
      <Header />
      <main id="main" tabIndex={-1}>
        <div className="opening-sequence">
          <DessertHero />
          <HydrateWhenVisible id="featured-desserts">
            <FeaturedDesserts />
          </HydrateWhenVisible>
          <section
            id="collection"
            className="collection-intro page-gutter"
            aria-labelledby="collection-title"
          >
            <div className="collection-heading">
              <div>
                <p className="eyebrow">LET YOUR CURIOSITY PICK THE NEXT BITE</p>
                <h2 id="collection-title">
                  What are you
                  <br />
                  in the mood for?
                </h2>
              </div>
              <div className="collection-aside">
                <p>
                  Get to know a flavour.
                  <br />
                  Find a new favourite.
                </p>
              </div>
            </div>
            <HydrateWhenVisible id="collection-explorer">
              <CollectionExplorer />
            </HydrateWhenVisible>
          </section>
        </div>
        <div id="narrative">
          <NarrativeMotion />
          <BrandStory />
          <Celebrations />
          <HydrateWhenVisible id="store-discovery">
            <StoreDiscovery />
          </HydrateWhenVisible>
        </div>
      </main>
      <Footer />
    </>
  );
}
