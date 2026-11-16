import { featuredProducts, naira } from "@/data/landing-content";
import { store } from "@/lib/design";
import { Arrow } from "./icons";
import { EditorialImage } from "./editorial-image";
import styles from "./narrative.module.css";

export function FeaturedDesserts() {
  return (
    <section
      className={`${styles.featured} page-gutter`}
      aria-labelledby="featured-title"
    >
      <div className={styles.featuredComposition}>
        <div className={styles.featuredIntro}>
          <p className="eyebrow" data-reveal="copy">
            A FEW VERY GOOD PLACES TO START
          </p>
          <h2 id="featured-title" data-reveal="title">
            Worth making
            <br />
            <em>room for.</em>
          </h2>
          <p className={styles.bodyCopy} data-reveal="copy">
            For the just-because days. The one-more-bite days. And every
            delicious little moment in between.
          </p>
          <a className={styles.textLink} href={store + "shop/"}>
            Discover all our treats <Arrow diagonal />
          </a>
        </div>
        {featuredProducts.map((product, index) => (
          <article
            className={`${styles.product} ${styles[product.id]}`}
            key={product.id}
          >
            <a
              href={store + "product/" + product.slug + "/"}
              className={styles.productImageLink}
              aria-label={`${product.available ? product.category : 'CURRENTLY OUT OF STOCK'} — view ${product.name} in the official store`}
            >
              <div className={styles.productPhoto} data-reveal="image">
                <EditorialImage
                  name={product.image}
                  alt={product.alt}
                  sizes={
                    index === 0
                      ? "(max-width: 767px) 44vw, (max-width: 1100px) 32vw, 380px"
                      : "(max-width: 767px) 44vw, 260px"
                  }
                />
              </div>
              <span className={styles.productBadge}>
                {!product.available
                  ? "CURRENTLY OUT OF STOCK"
                  : product.category}
              </span>
            </a>
            <div className={styles.productTitle}>
              <h3>
                <a href={store + "product/" + product.slug + "/"}>
                  {product.name}
                </a>
              </h3>
              <span>{naira(product.price)}</span>
            </div>
            <p className={styles.productDescription}>{product.description}</p>
            <p className={styles.productNote}>{product.note}</p>
          </article>
        ))}
      </div>
      <div className={styles.catalogueFootnote}>
        <span>THE EVERYDAY CAN BE EXTRAORDINARY.</span>
        <p>
          Prices & availability checked 16 November 2026. Confirm in the
          official shop.
        </p>
      </div>
    </section>
  );
}
