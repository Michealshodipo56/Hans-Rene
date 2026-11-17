"use client";
import { useState } from "react";
import { addToCart } from "@/lib/order-request";
import styles from "@/app/content-pages.module.css";

export function AddToRequest({ slug }: { slug: string }) {
  const [added, setAdded] = useState(false);
  return <div className={styles.addRequest}>
    <button type="button" className={styles.primaryLink} onClick={() => { addToCart(slug); setAdded(true); }}>Add to request ↗</button>
    {added && <a href="/cart">Added. Review your request →</a>}
  </div>;
}
