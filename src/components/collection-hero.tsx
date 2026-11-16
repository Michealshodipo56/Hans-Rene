import type { CSSProperties } from "react";
import type { CollectionHeroConfig, HeroParticleKind } from "@/lib/collection-hero";
import { makeHeroParticles } from "@/lib/collection-hero";
import { Arrow, DessertIcon } from "./icons";
import { CollectionHeroPhoto } from "./collection-hero-photo";
import { CollectionHeroMotion } from "./collection-hero-motion";
import styles from "./collection-hero.module.css";

function ParticleShape({ kind }: { kind: HeroParticleKind }) {
  if (kind === "sprinkle") return <rect x="9" y="2" width="6" height="20" rx="3" />;
  if (kind === "melt") return <path d="M12 1C10 6 4 11 4 16a8 8 0 0 0 16 0C20 11 14 6 12 1Z" />;
  if (kind === "flake") return <ellipse cx="12" cy="12" rx="5" ry="10" />;
  if (kind === "sugar") return <path d="m12 2 9 10-9 10L3 12Z" />;
  return <path d="m5 4 12-2 5 10-6 10-13-5Z" />;
}

export function CollectionHero({ config }: { config: CollectionHeroConfig }) {
  const id = `hero-${config.slug}`;
  const particles = makeHeroParticles(config.seed, config.particles);
  return (
    <section
      id={id}
      className={styles.hero}
      aria-labelledby={`${id}-title`}
      style={{ "--collection-surface": config.surface, "--collection-drip": config.drip } as CSSProperties}
    >
      <CollectionHeroMotion id={id} />
      <div className={styles.inner}>
        <div className={styles.breadcrumb}>
          <a href="/">The sweet shop</a><span aria-hidden="true">/</span>
          <span>{config.name}</span>
        </div>
        <div className={styles.wordMask} aria-hidden="true">
          <span className={styles.word}>{config.word}</span>
        </div>
        {[false, true].map((front) => (
          <div
            key={String(front)}
            className={`${styles.particleDepth} ${front ? styles.frontParticles : styles.backParticles}`}
            aria-hidden="true"
          >
            <div className={styles.particleScroll} data-scroll-drift={front ? -5 : 5}>
              {particles.filter((p) => p.front === front).map((particle) => (
                <span
                  key={particle.id}
                  className={`${styles.particle} ${particle.id >= 24 ? styles.desktopParticle : ""} ${styles[`colour${particle.colour}`]}`}
                  style={{ left: `${particle.x}%`, top: `${particle.y}%`, width: particle.size, height: particle.size, "--particle-angle": `${particle.rotation}deg`, "--particle-delay": `${particle.delay}ms` } as CSSProperties}
                >
                  <svg viewBox="0 0 24 24"><ParticleShape kind={particle.kind} /></svg>
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className={styles.photoDepth}>
          <div className={styles.photoScroll} data-scroll-drift={-5}>
            <figure className={styles.photoArrival}>
              <div className={styles.photoHalo} aria-hidden="true" />
              <CollectionHeroPhoto {...config.photo} />
              <figcaption className={styles.photoCaption}>
                <span>{config.photo.product} <span className={styles.inStores}>· {config.photo.status}</span></span>
                <small>Hero photography placeholder —<br />high-resolution cutout required</small>
              </figcaption>
            </figure>
          </div>
        </div>
        <div className={styles.content}>
          <p className="eyebrow">{config.tagline}</p>
          <h1 id={`${id}-title`}>{config.name}</h1>
          <p className={styles.description}>{config.description}</p>
          <a className={`button ${styles.cta}`} href={config.cta.href}>
            {config.cta.label}<Arrow diagonal />
          </a>
        </div>
        <div className={styles.storeNote}>
          <DessertIcon kind="gelato" size={38} />
          <span>Handcrafted in Nigeria.<br />Since 2010.</span>
          <a href="/#locations">Find a gelateria <Arrow diagonal /></a>
        </div>
      </div>
      <div className={styles.drip} aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0 0H1440V100H0Z" fill="var(--collection-drip)" />
          <path className={styles.dripEdge} d="M0 0H1440V22C1404 22 1420 58 1394 58S1386 21 1358 21H1280C1248 21 1269 81 1237 81S1228 20 1199 20H1120C1091 20 1110 43 1085 43S1077 20 1051 20H933C902 20 922 67 892 67S884 20 852 20H742C712 20 729 44 704 44S695 20 669 20H550C515 20 538 91 506 91S498 20 465 20H339C308 20 328 61 300 61S292 20 261 20H145C119 20 131 42 107 42S97 20 72 20H0Z" fill="var(--collection-surface)" />
          <g className={styles.dropOne}><ellipse cx="506" cy="34" rx="7" ry="10" fill="var(--collection-surface)" /></g>
          <g className={styles.dropTwo}><ellipse cx="1237" cy="31" rx="6" ry="9" fill="var(--collection-surface)" /></g>
        </svg>
      </div>
    </section>
  );
}
