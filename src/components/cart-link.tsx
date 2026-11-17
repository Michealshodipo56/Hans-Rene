"use client";
import { useEffect, useState } from "react";
import { CART_EVENT, readCart } from "@/lib/order-request";
import styles from "./header.module.css";

export function CartLink() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const sync = () => setCount(readCart().reduce((sum, line) => sum + line.quantity, 0));
    sync();
    window.addEventListener(CART_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(CART_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  return <a className={styles.cartLink} href="/cart" aria-label={`Order request${count ? `, ${count} items` : ""}`}>
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 8h16l-1.4 12H5.4L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>
    <span>{count > 0 ? count : "Bag"}</span>
  </a>;
}
