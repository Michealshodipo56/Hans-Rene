"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { ShopCollection } from "@/lib/shop-collections";
import * as Dialog from "@radix-ui/react-dialog";
import styles from "./gelato-catalogue.module.css";
import { whatsappOrderUrl } from "@/lib/whatsapp-order";

type Product = {name:string;slug:string;url:string;image:string;images:string[];description:string;tags:string[];containsAlcohol:boolean;price?:number;priceMin?:number;priceMax?:number;status:string;actionUrl:string};
const money=(n:number)=>`₦${new Intl.NumberFormat("en-NG").format(n)}`;
const price=(p:Product)=>p.price!==undefined?money(p.price):p.priceMin!==undefined&&p.priceMax!==undefined?`${money(p.priceMin)} to ${money(p.priceMax)}`:"Price [PLACEHOLDER]";
const low=(p:Product)=>p.price??p.priceMin??0;
const typeLabel=(p:Product)=>p.tags.includes("gelato")&&p.tags.includes("sorbet")?"GELATO & SORBET":p.tags.includes("sorbet")?"SORBET":"GELATO";
export function CollectionCatalogue({products,snapshotDate,config}:{products:Product[];snapshotDate:string;config:ShopCollection}) {
  const filters=config.slug==="gelato-sorbet"?["All flavours","Gelato","Sorbet","Contains alcohol"]:["All products"];
  const [filter,setFilter]=useState(config.slug==="gelato-sorbet"?"All flavours":"All products");
  const [sort,setSort]=useState("featured");
  const [selected,setSelected]=useState<Product|null>(null);
  const visible=useMemo(()=>products.filter(p=>filter.startsWith("All")||filter==="Contains alcohol"&&p.containsAlcohol||p.tags.includes(filter.toLowerCase())).sort((a,b)=>sort==="price-low"?low(a)-low(b):sort==="price-high"?low(b)-low(a):sort==="name"?a.name.localeCompare(b.name):0),[products,filter,sort]);
  return <>
    <section id="flavours" className={styles.catalogue} style={{"--catalogue-tint":config.surface,"--catalogue-ink":config.ink} as CSSProperties} aria-labelledby="flavours-title"><div className={styles.heading}><div><p className="eyebrow">THE SWEET SHOP MENU</p><h2 id="flavours-title">{config.slug==="gelato-sorbet"?<>Find your <em>happy flavour.</em></>:<>Explore the <em>collection.</em></>}</h2></div><p>A little something to love, made with care.</p></div>
      <div className={styles.tools}><div className={styles.filters} aria-label="Filter flavours">{filters.map(x=><button key={x} type="button" className={filter===x?styles.active:""} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</div><label className={styles.sort}>Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="name">Name A–Z</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
      <p className={styles.count} role="status">Showing {visible.length} of {products.length} products</p>
      {visible.length===0?<div className={styles.empty}><h3>No products found.</h3><button type="button" onClick={()=>setFilter(filters[0])}>Show all products</button></div>:<div className={styles.grid}>{visible.map((p,i)=><article className={styles.card} key={p.slug}><div className={styles.imageWrap} style={{backgroundColor:config.surface}}><img className={styles.primaryImage} src={p.image} alt={p.name} loading={i<4?"eager":"lazy"} width="800" height="800"/>{p.images[1]&&p.images[1]!==p.image&&<img className={styles.alternateImage} src={p.images[1]} alt="" aria-hidden="true" loading="lazy" decoding="async" width="800" height="800"/>}<div className={styles.badges}><span>{config.slug==="gelato-sorbet"?typeLabel(p):config.name.toUpperCase()}</span>{p.containsAlcohol&&<span>CONTAINS ALCOHOL</span>}</div><button type="button" className={styles.quick} onClick={()=>setSelected(p)} aria-label={`Quick view ${p.name}`}>Quick view ↗</button></div><div className={styles.cardMeta}><div><h3><a href={`/product/${p.slug}`}>{p.name}</a></h3><p>{price(p)}</p></div><a className={styles.orderArrow} href={whatsappOrderUrl(p.name,config.slug)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${p.name} on WhatsApp`} title={`Order ${p.name} on WhatsApp`}>Order ↗</a></div></article>)}</div>}
      <div className={styles.priceNote}>Prices as of {new Date(`${snapshotDate}T12:00:00Z`).toLocaleDateString("en-NG",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}. Final prices and availability are confirmed at the store. Use the arrow beside a product to order on WhatsApp, or Quick View to read its details. No payment is taken here.</div>
    </section>
    <section className={styles.visit} style={{backgroundColor:config.surface}}><p className="eyebrow">GOOD THINGS ARE MADE TO SHARE</p><h2>There’s always room<br/><em>for something sweet.</em></h2><p>Discover more of the sweet life with Hans & René.</p><a href="/shop">Explore the sweet shop ↗</a></section>
    <Dialog.Root open={!!selected} onOpenChange={open=>{if(!open)setSelected(null)}}><Dialog.Portal><Dialog.Overlay className={styles.overlay}/><Dialog.Content className={styles.dialog} aria-describedby="quick-description"><Dialog.Close className={styles.close} aria-label="Close quick view">×</Dialog.Close>{selected&&<><div className={styles.dialogImage}><img src={selected.images[1]??selected.image} width="800" height="800" alt={selected.name}/></div><div className={styles.dialogCopy}><p className="eyebrow">{config.name.toUpperCase()} · {selected.status.toUpperCase()}</p><Dialog.Title>{selected.name}</Dialog.Title><p className={styles.dialogPrice}>{price(selected)}</p>{selected.containsAlcohol&&<strong className={styles.alcohol}>CONTAINS ALCOHOL</strong>}<Dialog.Description id="quick-description">{selected.description||"Description [PLACEHOLDER]"}</Dialog.Description><a href={`/product/${selected.slug}`} className={styles.visitLink}>See product details ↗</a><a href={whatsappOrderUrl(selected.name,config.slug)} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>Order on WhatsApp ↗</a></div></>}</Dialog.Content></Dialog.Portal></Dialog.Root>
  </>;
}
