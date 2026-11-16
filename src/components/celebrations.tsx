import { EditorialImage } from "./editorial-image";
import { Arrow } from "./icons";
import { store } from "@/lib/design";
import styles from "./narrative.module.css";

export function Celebrations() {
  return (
    <section
      id="celebrations"
      className={`${styles.celebrations} page-gutter`}
      aria-labelledby="celebrations-title"
    >
      <div className={styles.celebrationTop}>
        <p className="eyebrow">GOOD COMPANY. SOMETHING SWEET.</p>
        <span className={styles.chapterNumber}>03 / LET’S CELEBRATE</span>
      </div>
      <div className={styles.celebrationGrid}>
        <div className={styles.celebrationVisual}>
          <figure className={styles.cakeFigure}>
            <div data-reveal="image">
              <EditorialImage
                name="celebration-cakes"
                alt="Pink and pistachio-coloured Hans and René cakes with berries and white flowers"
                width={1000}
                height={600}
                sizes="(max-width: 767px) 88vw, 500px"
              />
            </div>
            <figcaption>
              For the moments you’ll want another slice of.
            </figcaption>
          </figure>
          <figure className={styles.dessertInset}>
            <EditorialImage
              name="event-dessert"
              alt="A plated dessert served on a Hans and René wooden board"
              sizes="(max-width: 767px) 120px, 180px"
            />
          </figure>
        </div>
        <div className={styles.celebrationCopy}>
          <h2 id="celebrations-title" data-reveal="title">
            Make it
            <br />a <em>sweet</em>
            <br />
            occasion.
          </h2>
          <p className={styles.bodyCopy} data-reveal="copy">
            A birthday cake with a little personality. Gelato for your favourite
            people. Desserts that give everyone a reason to linger.
          </p>
          <p className={styles.bodyCopy} data-reveal="copy">
            From custom cakes to event catering, let’s make your next gathering
            a little more Hans & René.
          </p>
          <div className={styles.celebrationActions}>
            <a className="button button-yellow" href={store + "events/"}>
              Explore events & catering <Arrow diagonal />
            </a>
            <a
              className={styles.textLink}
              href="https://wa.me/2348087773333?text=Hello%20Hans%20%26%20Ren%C3%A9%2C%20I%27d%20like%20to%20enquire%20about%20a%20custom%20cake."
            >
              Talk cakes with our bakery <Arrow diagonal />
            </a>
          </div>
          <p className={styles.smallNote}>
            Whole cakes are collected from our Victoria Island bakery.
          </p>
        </div>
      </div>
    </section>
  );
}
