import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AddToRequest } from "@/components/add-to-request";
import catalogue from "../../../../data/products.json";
import styles from "../../content-pages.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return catalogue.products.map(product => ({ slug: product.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = catalogue.products.find(item => item.slug === slug);
  return { title: product ? `${product.name} — Hans & René` : "Product not found", description: product?.description || "Explore Hans & René treats." };
}
const money = (value: number) => `₦${value.toLocaleString("en-NG")}`;
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = catalogue.products.find(item => item.slug === slug);
  if (!product) notFound();
  const category = product.collection;
  const price = product.price !== undefined ? money(product.price) : product.priceMin !== undefined && product.priceMax !== undefined ? `${money(product.priceMin)} to ${money(product.priceMax)}` : "Price [PLACEHOLDER]";
  const available = product.stockStatus !== "out of stock";
  return <><Header/><main id="main" tabIndex={-1} className={styles.productPage}>
    <div className={styles.productGallery}><div className={styles.productMain}><img src={product.image} alt={product.name} width="800" height="800"/></div>{product.images[1] && <img className={styles.productAlt} src={product.images[1]} alt={`${product.name}, another view`} width="800" height="800" loading="lazy"/>}</div>
    <div className={styles.productInfo}><p className="eyebrow"><a href={`/${category}`}>{category.replace("-sorbet", " & sorbet").toUpperCase()}</a> / HANDCRAFTED IN NIGERIA</p><h1>{product.name}</h1><p className={styles.productPrice}>{price}</p>{product.containsAlcohol && <strong className={styles.notice}>CONTAINS ALCOHOL</strong>}<p className={styles.productDescription}>{product.description || "Description [PLACEHOLDER]"}</p><p className={styles.availability}>{product.status === "In stores" ? "Available in stores" : available ? "Ask the team to confirm availability" : "Listed as out of stock on the catalogue snapshot"}</p>
      <AddToRequest slug={product.slug} canAddToBag={product.status !== "In stores" && available} />{product.status === "In stores" && <a className={styles.backLink} href="/stores">Find a gelateria ↗</a>}
      <p className={styles.sourceNote}>Prices as of 16 November 2026. Final price and availability are confirmed by the team. WhatsApp opens with a prepared message; review and send it in WhatsApp. Nothing here takes payment or confirms an order.</p><a className={styles.backLink} href={`/${category}`}>← Back to {category.replace("-sorbet", " & sorbet")}</a>
    </div>
  </main><Footer/></>;
}
