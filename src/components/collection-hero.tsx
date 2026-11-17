import type { CSSProperties } from "react";
import { CollectionHeroMotion } from "./collection-hero-motion";
import { Arrow } from "./icons";
import styles from "./collection-hero.module.css";

export function CollectionHero() {
  return <section id="hero-gelato-sorbet" className={styles.hero} aria-labelledby="gelato-title">
    <CollectionHeroMotion id="hero-gelato-sorbet" />
    <div className={styles.inner}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">The sweet shop</a><span aria-hidden="true">/</span><span>Gelato & Sorbet</span></nav>
      <div className={styles.wordMask} aria-hidden="true"><span className={styles.word}>GELATO</span></div>
      <div className={styles.backParticles} aria-hidden="true" data-scroll-drift={4}>{Array.from({length:18},(_,i)=><i key={i} className={styles.particle} style={{"--i":i,"--x":`${(i*37)%96}%`,"--y":`${15+(i*29)%64}%`} as CSSProperties}/>)}</div>
      <div className={styles.productDepth} data-scroll-drift={-5}>
        <picture className={styles.productPicture}>
          <source media="(max-width: 767px)" srcSet="/images/gelato-campaign-mobile.webp" />
          <img src="/images/gelato-campaign.webp" width="1024" height="1536" alt="Stylized pistachio gelato cone with floating nuts and chocolate, created as campaign artwork" fetchPriority="high" />
        </picture>
      </div>
      <div className={styles.frontParticles} aria-hidden="true" data-scroll-drift={-5}>{Array.from({length:10},(_,i)=><i key={i} className={styles.particle} style={{"--i":i,"--x":`${8+(i*53)%84}%`,"--y":`${24+(i*37)%59}%`} as CSSProperties}/>)}</div>
      <div className={styles.copy}><p className="eyebrow">HANDCRAFTED IN NIGERIA · SINCE 2010</p><h1 id="gelato-title">Gelato &<br/>Sorbet</h1><p>Silky, creamy, and swirled with magic. Meet the scoops that make any day sweeter.</p><a className={styles.cta} href="#flavours">Explore the flavours <Arrow diagonal /></a></div>
      <div className={styles.sideNote}><span>01 / THE SWEET LIFE</span><p>Fresh scoops. Endless little joys.</p><span className={styles.artNote}>Hero image: generated campaign artwork</span></div>
    </div>
    <div className={styles.drip} aria-hidden="true"><svg viewBox="0 0 1440 118" preserveAspectRatio="none"><path fill="#e4e8d6" d="M0 0H1440V43c-23-1-18 63-46 63s-19-66-47-66h-99c-26 0-16 39-42 39s-15-39-41-39h-111c-31 0-16 76-49 76s-18-75-50-75H839c-32 0-14 37-44 37s-15-37-45-37H631c-27 0-15 58-43 58s-16-58-43-58H427c-32 0-14 75-48 75s-17-75-50-75H196c-26 0-13 36-42 36s-14-36-43-36H0Z"/></svg></div>
  </section>;
}
