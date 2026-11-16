import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CollectionHero } from "@/components/collection-hero";
import { gelatoHero, collectionHeroImageSizes } from "@/lib/collection-hero";

export const metadata: Metadata = {
  title: "Gelato & Sorbet — Hans & René",
  description: "Discover Hans & René gelato and sorbet. Handcrafted in Nigeria, with flavours to explore in stores.",
};

export default function GelatoPage() {
  return (
    <>
      <link rel="preload" as="image" fetchPriority="high" type="image/avif" href="/images/pistachio-800.avif" imageSrcSet="/images/pistachio-400.avif 400w, /images/pistachio-640.avif 640w, /images/pistachio-800.avif 800w" imageSizes={collectionHeroImageSizes} />
      <Header />
      <main id="main" tabIndex={-1}>
        <CollectionHero config={gelatoHero} />
      </main>
      <Footer />
    </>
  );
}
