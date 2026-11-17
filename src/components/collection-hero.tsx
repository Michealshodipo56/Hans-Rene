import type { CSSProperties } from "react";
import { CollectionHeroMotion } from "./collection-hero-motion";
import type { ShopCollection } from "@/lib/shop-collections";
import { Arrow } from "./icons";
import styles from "./collection-hero.module.css";

export function CollectionHero({ config }: { config: ShopCollection }) {
  return <section id={`hero-${config.slug}`} className={styles.hero} aria-labelledby="collection-title" style={{"--hero-surface":config.surface,"--hero-ink":config.ink,"--hero-drip":config.drip,"--word-scale":config.scale} as CSSProperties}>
    <CollectionHeroMotion id={`hero-${config.slug}`} />
    <div className={styles.inner}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">The sweet shop</a><span aria-hidden="true">/</span><span>{config.name}</span></nav>
      <div className={styles.wordMask} aria-hidden="true"><span className={styles.word}>{config.word}</span></div>
      <div className={styles.backParticles} aria-hidden="true" data-scroll-drift={4}>{Array.from({length:18},(_,i)=><i key={i} className={styles.particle} style={{"--i":i,"--x":`${(i*37)%96}%`,"--y":`${15+(i*29)%64}%`} as CSSProperties}/>)}</div>
      <div className={styles.productDepth}>
        <picture className={styles.productPicture} data-scroll-drift={-5}>
          <source media="(max-width: 767px)" srcSet={`/images/${config.artwork}-campaign-mobile.webp`} />
          <img src={`/images/${config.artwork}-campaign.webp`} width="1024" height="1536" alt={`Stylized ${config.name.toLowerCase()} campaign artwork with floating ingredients`} fetchPriority="high" />
        </picture>
      </div>
      <div className={styles.frontParticles} aria-hidden="true" data-scroll-drift={-5}>{Array.from({length:10},(_,i)=><i key={i} className={styles.particle} style={{"--i":i,"--x":`${8+(i*53)%84}%`,"--y":`${24+(i*37)%59}%`} as CSSProperties}/>)}</div>
      <div className={styles.copy}><p className="eyebrow">{config.tagline}</p><h1 id="collection-title">{config.name}</h1><p>{config.description}</p>{config.proposedCopy&&<small>[PROPOSED COPY]</small>}<a className={styles.cta} href="#flavours">Explore the collection <Arrow diagonal /></a></div>
      <div className={styles.sideNote}><span>01 / THE SWEET LIFE</span><p>{config.note}</p><span className={styles.artNote}>Hero image: generated campaign artwork</span></div>
    </div>
    <div className={styles.drip} aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none">
      <path fill="var(--hero-drip)" d="M0 0H1440V27C1418 27 1410 29 1399 37C1383 50 1388 88 1368 89C1345 90 1356 46 1334 37C1322 32 1294 31 1265 34C1232 38 1249 113 1219 113C1188 113 1211 42 1172 36C1150 32 1118 33 1095 35C1072 37 1081 65 1060 68C1037 70 1048 42 1027 36C1008 31 959 31 936 35C906 40 924 100 897 100C869 100 887 45 855 38C830 33 786 34 758 36C731 39 743 74 718 75C692 76 708 43 679 37C653 32 612 34 584 36C552 39 569 118 537 118C502 118 528 41 495 36C464 31 420 32 390 37C361 42 377 80 350 83C322 85 338 43 307 37C281 32 235 32 208 36C179 40 193 68 167 70C142 72 156 40 127 36C99 32 76 33 54 36C32 39 26 48 0 43Z"/>
      <path fill="none" stroke="#f6f8ed" strokeOpacity=".58" strokeWidth="3" strokeLinecap="round" d="M56 41C83 37 108 37 127 40M391 41C422 36 466 36 495 40M758 40C786 38 829 37 855 41M1095 39C1118 37 1151 36 1172 40"/>
    </svg></div>
  </section>;
}
