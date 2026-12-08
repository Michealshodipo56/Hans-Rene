"use client";
import { useState } from "react";
import catalogue from "../../data/products.json";
import { addToCart } from "@/lib/order-request";
import styles from "@/app/content-pages.module.css";

/** Ordering is completed in WhatsApp, not through this demo storefront. */
export function AddToRequest({ slug, canAddToBag = true }: { slug: string; canAddToBag?: boolean }) {
  const [added, setAdded] = useState(false);
  const product = catalogue.products.find(item => item.slug === slug);
  const number = product?.collection === "treats" ? "2349044435286" : "2348087773333";
  const text = product
    ? `Hello Hans & René! I'm interested in ${product.name}. Could you please confirm whether I can order it, the current price, and the pickup or delivery options? Thank you!`
    : "";
  const orderUrl = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  return <div className={styles.addRequest}>
    {product && <a className={styles.primaryLink} href={orderUrl} target="_blank" rel="noopener noreferrer">{canAddToBag ? "Order on WhatsApp ↗" : "Ask on WhatsApp ↗"}</a>}
    {canAddToBag && <button type="button" onClick={() => { addToCart(slug); setAdded(true); }}>Add to request bag +</button>}
    {added && <a href="/cart">Review your request bag →</a>}
  </div>;
}
