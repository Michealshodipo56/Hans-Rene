import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CollectionHero } from "@/components/collection-hero";
import { gelatoHero } from "@/lib/collection-hero";

export const metadata: Metadata = {
  title: "Gelato & Sorbet — Hans & René",
  description: "Discover Hans & René gelato and sorbet. Handcrafted in Nigeria, with flavours to explore in stores.",
};

export default function GelatoPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <CollectionHero config={gelatoHero} />
      </main>
      <Footer />
    </>
  );
}
