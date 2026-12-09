"use client";
import { useState } from "react";
import {
  explorerProducts,
  productPrice,
  productUrl,
  catalogueDate,
} from "@/data/explorer-catalogue";
import { shopCategories, collectionHref } from "@/lib/design";
import { Arrow } from "./icons";
import { EditorialImage } from "./editorial-image";
import styles from "./product-showcase.module.css";
import { whatsappOrderUrl } from "@/lib/whatsapp-order";
const selection = [
  "pistachio",
  "carrot-cake",
  "salted-caramel-cupcake",
  "brownie",
  "zobo",
  "banana-loaf",
  "chocolate-chip-cookie",
  "hazelnut",
];
export function FeaturedDesserts() {
  const [alternate, setAlternate] = useState<Record<string, boolean>>({});
  const [requested, setRequested] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState<Record<string, boolean>>({});
  return (
    <section
      id="products"
      className={`${styles.showcase} page-gutter`}
      aria-labelledby="featured-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">
              FRESH SCOOPS. FAVOURITE BAKES. LITTLE OBSESSIONS.
            </p>
            <h2 id="featured-title" aria-label="Meet your sweet favourites.">
              Meet your
              <br className={styles.mobileBreak} /> <em>sweet favourites.</em>
            </h2>
          </div>
          <div className={styles.headingAside}>
            <div id="sun-end" className="sun-destination" aria-hidden="true" />
            <p>
              A little taste of everything we do.
              <br />
              The only hard part? Choosing.
            </p>
          </div>
        </div>
        <div className={styles.grid}>
          {selection.map((id, index) => {
            const p = explorerProducts.find((p) => p.id === id)!;
            return (
              <article
                key={id}
                className={styles.product}
                data-alternate={!!alternate[id]}
                data-ready={!!ready[id]}
              >
                <div
                  className={styles.visual}
                  onPointerEnter={() =>
                    setRequested((r) => (r[id] ? r : { ...r, [id]: true }))
                  }
                  onFocusCapture={() =>
                    setRequested((r) => (r[id] ? r : { ...r, [id]: true }))
                  }
                >
                  <a
                    href={productUrl(p)}
                    aria-label={`View ${p.name} in the official shop`}
                    className={styles.photoLink}
                  >
                    <EditorialImage
                      name={p.image}
                      alt={p.alt}
                      className={styles.primaryImage}
                      sizes="(max-width: 767px) 44vw, (max-width: 1023px) 29vw, 320px"
                    />
                    {requested[id] && (
                      <EditorialImage
                        name={"alternate-" + id}
                        alt={`Another view of ${p.name}, from the official product gallery`}
                        className={styles.alternateImage}
                        sizes="(max-width: 767px) 44vw, (max-width: 1023px) 29vw, 320px"
                        onLoad={() => setReady((r) => ({ ...r, [id]: true }))}
                      />
                    )}
                  </a>
                  <span className={styles.category}>{p.kind}</span>
                  <button
                    type="button"
                    className={styles.swap}
                    aria-label={`See another view of ${p.name}`}
                    aria-pressed={!!alternate[id]}
                    onClick={() => {
                      setRequested((r) => ({ ...r, [id]: true }));
                      setAlternate((a) => ({ ...a, [id]: !a[id] }));
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 8h15m-4-4 4 4-4 4M20 16H5m4 4-4-4 4-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </button>
                </div>
                <div className={styles.productInfo}>
                  <span className={styles.index}>0{index + 1}</span>
                  <h3>
                    <a href={productUrl(p)}>{p.name}</a>
                  </h3>
                  <p className={styles.price}>{productPrice(p)}</p>
                  <a
                    className={styles.productArrow}
                    href={whatsappOrderUrl(p.name, p.kind)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Order ${p.name} on WhatsApp`}
                    aria-label={`Order ${p.name} on WhatsApp`}
                  >
                    <Arrow diagonal />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <div className={styles.shopLine}>
          <p>Made with care. Best enjoyed with company.</p>
          <a className="button button-yellow" href="/shop">
            Shop all the good stuff <Arrow diagonal />
          </a>
        </div>
        <div className={styles.categoryShop}>
          <div className={styles.categoryIntro}>
            <p className="eyebrow">FOLLOW YOUR CRAVING</p>
            <h3>
              There’s a whole
              <br />
              lot more to love.
            </h3>
          </div>
          <nav aria-label="Shop by dessert category">
            {shopCategories.map((c, i) => (
              <a href={collectionHref(c.href)} key={c.name}>
                <span>0{i + 1}</span>
                {c.name}
                <Arrow diagonal />
              </a>
            ))}
          </nav>
        </div>
        <p className={styles.snapshot}>
          Prices & availability checked {catalogueDate}. Use the arrow to
          order on WhatsApp; the team confirms final price and availability.
        </p>
      </div>
    </section>
  );
}
