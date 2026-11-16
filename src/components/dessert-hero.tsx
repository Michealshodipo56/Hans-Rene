import { Arrow, DessertIcon } from "./icons";
import { SunJourney } from "./sun-journey";
import { store, collectionHref } from "@/lib/design";
import styles from "./dessert-hero.module.css";
function HeroPhoto({
  name,
  alt,
  priority = false,
}: {
  name: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`/images/${name}-400.avif 400w, /images/${name}-800.avif 800w`}
        sizes={
          priority
            ? "(max-width: 767px) 65vw, 480px"
            : "(max-width: 767px) 30vw, 200px"
        }
      />
      <img
        src={`/images/${name}-800.webp`}
        srcSet={`/images/${name}-400.webp 400w, /images/${name}-800.webp 800w`}
        sizes={
          priority
            ? "(max-width: 767px) 65vw, 480px"
            : "(max-width: 767px) 30vw, 200px"
        }
        width={800}
        height={800}
        alt={alt}
        loading="eager"
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
export function DessertHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className="eyebrow">
            THE GELATERIA. THE BAKERY. YOUR HAPPY PLACE.
          </p>
          <h1
            id="hero-title"
            aria-label="Life’s sweeter with a little of everything."
          >
            <span>Life’s sweeter</span>
            <em>
              with a little
              <br />
              of everything.
            </em>
          </h1>
          <p className={styles.description}>
            A scoop of gelato. A slice of cake. Something warm from the bakery.
            Handcrafted in Nigeria, for every kind of sweet tooth.
          </p>
          <div className={styles.actions}>
            <a className="button button-yellow" href="#products">
              Find your next favourite <Arrow />
            </a>
            <a className={styles.visit} href="#locations">
              Come for a little joy <Arrow diagonal />
            </a>
          </div>
          <p className={styles.note}>
            <DessertIcon kind="cookie" size={28} /> Small batches. Big happy
            feelings.
          </p>
        </div>
        <div
          className={styles.tableau}
          aria-label="A taste of our gelateria and bakery"
        >
          <div className={styles.mainDish}>
            <HeroPhoto
              name="shared-gelato"
              alt="Hands sharing Hans and René gelato with a crisp waffle cone"
              priority
            />
          </div>
          <a className={styles.scoop} href={collectionHref("gelato-sorbet/")}>
            <HeroPhoto
              name="zobo"
              alt="Vibrant hibiscus Zobo sorbet on a cone"
            />
            <span>
              Made to melt for. <Arrow diagonal />
            </span>
          </a>
          <a className={styles.cake} href={store + "cakes/"}>
            <HeroPhoto
              name="alternate-carrot-cake"
              alt="A slice of carrot cake showing its frosting and spiced sponge layers"
            />
            <span>
              Save room for cake. <Arrow diagonal />
            </span>
          </a>
          <a className={styles.bake} href={store + "pastries/"}>
            <HeroPhoto
              name="alternate-brownie"
              alt="A tray of freshly cut chocolate brownies"
            />
            <span>
              Fresh from our bakery. <Arrow diagonal />
            </span>
          </a>
          <SunJourney />
        </div>
      </div>
      <div className={styles.ribbon}>
        <span>GELATO & SORBET</span>
        <i>
          <DessertIcon kind="gelato" size={24} />
        </i>
        <span>CAKES & CUPCAKES</span>
        <i>
          <DessertIcon kind="cupcake" size={24} />
        </i>
        <span>PASTRIES & LOAVES</span>
        <i>
          <DessertIcon kind="cake" size={24} />
        </i>
        <span>THE LITTLE TREATS</span>
        <i>
          <DessertIcon kind="cookie" size={24} />
        </i>
        <span>MADE WITH JOY, SINCE 2010</span>
      </div>
    </section>
  );
}
