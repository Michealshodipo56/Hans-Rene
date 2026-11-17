import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CollectionHero } from "@/components/collection-hero";
import { CollectionCatalogue } from "@/components/gelato-catalogue";
import { shopCollections } from "@/lib/shop-collections";
import catalogue from "../../../data/products.json";

export const metadata: Metadata = {
  title: "Gelato & Sorbet — Hans & René",
  description: "Explore Hans & René gelato and sorbet flavours, handcrafted in Nigeria and available in stores.",
};

export default function GelatoPage() {
  const products = catalogue.products.filter(product => product.collection === "gelato-sorbet");
  return <><Header /><main id="main" tabIndex={-1}><CollectionHero config={shopCollections["gelato-sorbet"]} /><CollectionCatalogue products={products} snapshotDate={catalogue.snapshotDate} config={shopCollections["gelato-sorbet"]}/></main><Footer /></>;
}
