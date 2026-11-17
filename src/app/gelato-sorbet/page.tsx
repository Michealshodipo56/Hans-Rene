import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CollectionHero } from "@/components/collection-hero";
import { GelatoCatalogue } from "@/components/gelato-catalogue";
import catalogue from "../../../data/products.json";

export const metadata: Metadata = {
  title: "Gelato & Sorbet — Hans & René",
  description: "Explore Hans & René gelato and sorbet flavours, handcrafted in Nigeria and available in stores.",
};

export default function GelatoPage() {
  const products = catalogue.products.filter(product => product.collection === "gelato-sorbet");
  return <><Header /><main id="main" tabIndex={-1}><CollectionHero /><GelatoCatalogue products={products} snapshotDate={catalogue.snapshotDate}/></main><Footer /></>;
}
