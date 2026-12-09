"use client";
import { useState } from "react";
import catalogue from "../../data/products.json";
import { addToCart } from "@/lib/order-request";
import styles from "@/app/content-pages.module.css";
import { whatsappOrderUrl } from "@/lib/whatsapp-order";

/** Ordering is completed in WhatsApp, not through this demo storefront. */
export function AddToRequest({ slug, canAddToBag = true }: { slug: string; canAddToBag?: boolean }) {
  const [added, setAdded] = useState(false);
  const product = catalogue.products.find(item => item.slug === slug);
  const orderUrl = product ? whatsappOrderUrl(product.name, product.collection) : "#";
  return <div className={styles.addRequest}>
    {product && <a className={styles.primaryLink} href={orderUrl} target="_blank" rel="noopener noreferrer">Order on WhatsApp ↗</a>}
    {canAddToBag && <button type="button" onClick={() => { addToCart(slug); setAdded(true); }}>Add to request bag +</button>}
    {added && <a href="/cart">Review your request bag →</a>}
  </div>;
}
