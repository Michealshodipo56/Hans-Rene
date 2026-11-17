import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CollectionHero } from "@/components/collection-hero";
import { CollectionCatalogue } from "@/components/gelato-catalogue";
import { shopCollections } from "@/lib/shop-collections";
import catalogue from "../../../data/products.json";

const config = shopCollections["pastries"];
export const metadata: Metadata = { title: `${config.name} — Hans & René`, description: `Explore Hans & René ${config.name.toLowerCase()}, handcrafted in Nigeria.` };
export default function CollectionPage() {
  const products = catalogue.products.filter(product => product.collections.includes(config.slug));
  return <><Header /><main id="main" tabIndex={-1}><CollectionHero config={config} /><CollectionCatalogue products={products} snapshotDate={catalogue.snapshotDate} config={config} /></main><Footer /></>;
}
