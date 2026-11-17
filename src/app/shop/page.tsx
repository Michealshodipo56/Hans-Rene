import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { shopCollections } from "@/lib/shop-collections";
import catalogue from "../../../data/products.json";
import styles from "../content-pages.module.css";

export const metadata = { title: "The Sweet Shop — Hans & René" };

export default function ShopPage() {
  return <><Header/><main id="main" tabIndex={-1} className={styles.page}>
    <p className="eyebrow">HANS & RENÉ · THE SWEET LIFE</p>
    <h1>The sweet shop.</h1>
    <p>Find a scoop, a cake for the occasion, or a little something to make your day. Choose a collection to explore the full menu.</p>
    <div className={styles.collectionGrid}>
      {Object.values(shopCollections).map((collection, index) => <a
        key={collection.slug}
        className={styles.collectionTile}
        style={{ background: collection.surface, color: collection.ink }}
        href={`/${collection.slug}`}
      >
        <span className={styles.collectionIndex}>0{index + 1} / 06</span>
        <img src={`/images/${collection.artwork}-campaign.webp`} width="420" height="630" loading={index < 2 ? "eager" : "lazy"} alt="" aria-hidden="true" />
        <span className={styles.collectionText}><strong>{collection.name}</strong><small>{catalogue.products.filter(product => product.collections.includes(collection.slug)).length} products · Explore ↗</small></span>
      </a>)}
    </div>
    <p className={styles.sourceNote}>Prices as of 16 November 2026. Confirm final price and availability before ordering. Campaign artwork is generated; catalogue photographs represent listed products.</p>
  </main><Footer/></>;
}
