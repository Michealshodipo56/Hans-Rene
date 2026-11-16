import { Arrow } from "./icons";
import { EditorialImage } from "./editorial-image";
import { store } from "@/lib/design";
import styles from "./narrative.module.css";

export function BrandStory() {
  return (
    <section
      id="our-story"
      className={`${styles.story} page-gutter`}
      aria-labelledby="story-title"
    >
      <div className={styles.storyInner}>
        <p className="eyebrow" data-reveal="copy">
          OUR ROOTS ARE HERE. OUR DREAMS GO EVERYWHERE.
        </p>
        <h2 id="story-title" data-reveal="title">
          Born in Lagos.
          <br />
          Made for the
          <br />
          <em>sweet life.</em>
        </h2>
        <figure className={styles.storyFigure}>
          <div className={styles.storyPhoto} data-reveal="image">
            <EditorialImage
              name="shared-gelato"
              alt="Hands sharing a bowl of gelato with a waffle cone"
              sizes="(max-width: 767px) 64vw, 320px"
            />
          </div>
          <figcaption>A little joy is even better shared.</figcaption>
        </figure>
        <div className={styles.storyCopy} data-reveal="copy">
          <p>
            In 2010, Tayo Bolodeoku—affectionately known as Mrs. B—found joy in
            baking in her own kitchen. That small beginning became a much bigger
            dream: a gelateria made in Nigeria.
          </p>
          <p>
            Training in Italy and at Le Cordon Bleu brought new craft to that
            curiosity. In May 2015, the first Hans & René gelateria opened. The
            ambition has always been simple: to bring joy to Africa and beyond.
          </p>
          <a className={styles.textLink} href={store + "our-story/"}>
            The full, sweet story <Arrow diagonal />
          </a>
        </div>
        <dl className={styles.storyMilestones}>
          <div>
            <dt>2010</dt>
            <dd>A kitchen. A little curiosity.</dd>
          </div>
          <div>
            <dt>2015</dt>
            <dd>Our first gelateria opens.</dd>
          </div>
          <div>
            <dt>Always</dt>
            <dd>Room for something new.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
