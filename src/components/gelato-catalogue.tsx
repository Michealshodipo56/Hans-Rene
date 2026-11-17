"use client";

import { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import styles from "./gelato-catalogue.module.css";

type Product = {name:string;slug:string;url:string;image:string;images:string[];description:string;tags:string[];containsAlcohol:boolean;price?:number;priceMin?:number;priceMax?:number;status:string};
const money=(n:number)=>`₦${new Intl.NumberFormat("en-NG").format(n)}`;
const price=(p:Product)=>p.price!==undefined?money(p.price):p.priceMin!==undefined&&p.priceMax!==undefined?`${money(p.priceMin)} to ${money(p.priceMax)}`:"Price [PLACEHOLDER]";
const low=(p:Product)=>p.price??p.priceMin??0;
const typeLabel=(p:Product)=>p.tags.includes("gelato")&&p.tags.includes("sorbet")?"GELATO & SORBET":p.tags.includes("sorbet")?"SORBET":"GELATO";
const filters=["All flavours","Gelato","Sorbet","Contains alcohol"] as const;
export function GelatoCatalogue({products,snapshotDate}:{products:Product[];snapshotDate:string}) {
  const [filter,setFilter]=useState<(typeof filters)[number]>("All flavours");
  const [sort,setSort]=useState("featured");
  const [selected,setSelected]=useState<Product|null>(null);
  const visible=useMemo(()=>products.filter(p=>filter==="All flavours"||filter==="Contains alcohol"&&p.containsAlcohol||p.tags.includes(filter.toLowerCase())).sort((a,b)=>sort==="price-low"?low(a)-low(b):sort==="price-high"?low(b)-low(a):sort==="name"?a.name.localeCompare(b.name):0),[products,filter,sort]);
  return <>
    <section className={styles.intro} aria-labelledby="intro-title"><p className="eyebrow">FRESH SCOOPS, MADE WITH JOY</p><h2 id="intro-title">Cone-fessions of a <em>sweet tooth.</em></h2><p>Silky, creamy, and swirled with magic, our gelato and sorbet don’t just cool cravings, they melt worries.</p><span className={styles.scoopIcon} aria-hidden="true">◡</span></section>
    <section id="flavours" className={styles.catalogue} aria-labelledby="flavours-title"><div className={styles.heading}><div><p className="eyebrow">THE GELATERIA MENU</p><h2 id="flavours-title">Find your <em>happy flavour.</em></h2></div><p>Every scoop has a story. Which one is yours?</p></div>
      <div className={styles.tools}><div className={styles.filters} aria-label="Filter flavours">{filters.map(x=><button key={x} type="button" className={filter===x?styles.active:""} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</div><label className={styles.sort}>Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="name">Name A–Z</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
      <p className={styles.count} role="status">Showing {visible.length} of {products.length} flavours</p>
      {visible.length===0?<div className={styles.empty}><h3>No flavours found.</h3><button type="button" onClick={()=>setFilter("All flavours")}>Show all flavours</button></div>:<div className={styles.grid}>{visible.map((p,i)=><article className={styles.card} key={p.slug}><div className={styles.imageWrap}><img src={p.image} alt={p.name} loading={i<4?"eager":"lazy"} width="800" height="800"/><div className={styles.badges}><span>{typeLabel(p)}</span>{p.containsAlcohol&&<span>CONTAINS ALCOHOL</span>}</div><button type="button" className={styles.quick} onClick={()=>setSelected(p)} aria-label={`Quick view ${p.name}`}>Quick view ↗</button></div><div className={styles.cardMeta}><div><h3>{p.name}</h3><p>{price(p)}</p></div><button type="button" onClick={()=>setSelected(p)} aria-label={`View ${p.name} details`}>↗</button></div></article>)}</div>}
      <div className={styles.priceNote}>Prices as of {new Date(`${snapshotDate}T12:00:00Z`).toLocaleDateString("en-NG",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}. Final prices and availability are confirmed at the store. Gelato and sorbet are available in stores.</div>
    </section>
    <section className={styles.visit}><p className="eyebrow">GOOD THINGS COME IN SCOOPS</p><h2>Come in for<br/><em>a little joy.</em></h2><p>Find your nearest Hans & René gelateria in Lagos or Abuja.</p><a href="/#locations">Find a gelateria ↗</a></section>
    <Dialog.Root open={!!selected} onOpenChange={open=>{if(!open)setSelected(null)}}><Dialog.Portal><Dialog.Overlay className={styles.overlay}/><Dialog.Content className={styles.dialog} aria-describedby="quick-description"><Dialog.Close className={styles.close} aria-label="Close quick view">×</Dialog.Close>{selected&&<><div className={styles.dialogImage}><img src={selected.images[1]??selected.image} width="800" height="800" alt={selected.name}/></div><div className={styles.dialogCopy}><p className="eyebrow">{typeLabel(selected)} · IN STORES</p><Dialog.Title>{selected.name}</Dialog.Title><p className={styles.dialogPrice}>{price(selected)}</p>{selected.containsAlcohol&&<strong className={styles.alcohol}>CONTAINS ALCOHOL</strong>}<Dialog.Description id="quick-description">{selected.description||"Description [PLACEHOLDER]"}</Dialog.Description><a href="/#locations" className={styles.visitLink}>Find a gelateria ↗</a><a href={selected.url} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>View product on live store ↗</a></div></>}</Dialog.Content></Dialog.Portal></Dialog.Root>
  </>;
}
