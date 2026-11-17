"use client";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Arrow, Pin } from "./icons";
import { CartLink } from "./cart-link";
import { shopCategories, collectionHref } from "@/lib/design";
import styles from "./header.module.css";
const MobileMenu = dynamic(() => import("./mobile-menu"), {
  ssr: false,
  loading: () => (
    <span className="sr-only" role="status">
      Opening navigation…
    </span>
  ),
});
export function Header() {
  const [open, setOpen] = useState(false),
    [mounted, setMounted] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header className={`site-header ${styles.header}`} id="top">
      <div className={`announcement ${styles.announcement}`}>
        <span>HANDCRAFTED IN NIGERIA, SINCE 2010</span>
        <span>A little scoop of joy. A whole lot of Hans & René.</span>
        <a href="/stores">LAGOS & ABUJA ↗</a>
      </div>
      <nav className="nav-shell page-gutter" aria-label="Main navigation">
        <a
          href="/#top"
          className="brand-link"
          aria-label="Hans and René — Gelateria & Patisserie home"
        >
          <img
            src="/images/logo.webp"
            width="90"
            height="90"
            alt="Hans & René"
          />
          <span className={styles.brandDescriptor}>GELATERIA & PATISSERIE</span>
        </a>
        <div className={styles.inlineCategories}>
          {shopCategories.map((c) => (
            <a className="nav-link" href={collectionHref(c.href)} key={c.name}>
              {c.name}
            </a>
          ))}
        </div>
        <div className="nav-right">
          <CartLink />
          <a className="nav-link" href="/our-story">
            Our story
          </a>
          <a className="nav-link location-link" href="/stores">
            <Pin /> Find us
          </a>
          <a
            className="shop-link"
            href="/shop"
            aria-label="Browse the Hans and René sweet shop"
          >
            Shop all <Arrow diagonal />
          </a>
        </div>
        <button
          ref={trigger}
          className="menu-trigger"
          aria-label="Open navigation"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => {
            setMounted(true);
            setOpen(true);
          }}
        >
          <span />
          <span />
        </button>
      </nav>
      {mounted && (
        <MobileMenu
          open={open}
          onOpenChange={setOpen}
          restoreFocus={() => trigger.current?.focus()}
        />
      )}
    </header>
  );
}
