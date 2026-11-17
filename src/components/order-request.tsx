"use client";
import { useEffect, useMemo, useState } from "react";
import catalogue from "../../data/products.json";
import { CART_EVENT, CartLine, readCart, writeCart } from "@/lib/order-request";
import styles from "@/app/order-request.module.css";

const products = catalogue.products;
const money = (value:number) => `₦${value.toLocaleString("en-NG")}`;
const price = (product:typeof products[number]) => product.price !== undefined ? money(product.price) : product.priceMin !== undefined && product.priceMax !== undefined ? `${money(product.priceMin)} to ${money(product.priceMax)}` : "Price to confirm";
const contact = { bakery: { name:"Cakes & bakery", number:"2348087773333" }, treats: { name:"Treats & local pickup", number:"2349044435286" } };

export function OrderRequest() {
  const [lines,setLines]=useState<CartLine[]>([]);
  const [loaded,setLoaded]=useState(false);
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [method,setMethod]=useState("Pickup enquiry");
  const [notes,setNotes]=useState("");
  const [prepared,setPrepared]=useState(false);
  useEffect(() => {
    const sync=()=>{setLines(readCart());setLoaded(true)};
    sync();
    window.addEventListener(CART_EVENT,sync);
    window.addEventListener("storage",sync);
    return()=>{window.removeEventListener(CART_EVENT,sync);window.removeEventListener("storage",sync)};
  },[]);
  const items=useMemo(()=>lines.map(line=>({line,product:products.find(p=>p.slug===line.slug)})).filter((entry):entry is {line:CartLine;product:typeof products[number]}=>!!entry.product && entry.product.status!=="In stores" && entry.product.stockStatus!=="out of stock"),[lines]);
  const update=(slug:string,quantity:number)=>{writeCart(quantity===0?lines.filter(line=>line.slug!==slug):lines.map(line=>line.slug===slug?{...line,quantity:Math.max(1,Math.min(99,quantity))}:line));setPrepared(false)};
  const groups=[
    {key:"bakery" as const,entries:items.filter(({product})=>product.collection!=="treats")},
    {key:"treats" as const,entries:items.filter(({product})=>product.collection==="treats")},
  ].filter(group=>group.entries.length);
  const knownMinimum=items.reduce((sum,{line,product})=>sum+(product.price??product.priceMin??0)*line.quantity,0);
  const hasRange=items.some(({product})=>product.price===undefined);
  const link=(group:typeof groups[number])=>{
    const details=group.entries.map(({line,product})=>`• ${line.quantity} × ${product.name} (${price(product)})`).join("\n");
    const body=`Hello Hans & René! I'd like to enquire about these items:\n${details}\n\nName: ${name.trim()}\nPhone: ${phone.trim()}\nPreference: ${method}\nNotes: ${notes.trim()||"Please confirm availability, final prices and collection/delivery options."}\n\nI understand this is an enquiry, not a confirmed or paid order.`;
    return `https://wa.me/${contact[group.key].number}?text=${encodeURIComponent(body)}`;
  };
  return <div className={styles.layout}>
    <section aria-labelledby="bag-heading" className={styles.bag}>
      <p className="eyebrow">YOUR SWEET SELECTION</p><h1 id="bag-heading">Your request bag.</h1>
      <p className={styles.intro}>Gather a few favourites, then send the details directly to the Hans & René team for confirmation. No payment is taken here.</p>
      {!loaded?<p role="status">Loading your selection…</p>:items.length===0?<div className={styles.empty}><h2>Nothing in your bag yet.</h2><p>Find your next favourite in the sweet shop.</p><a href="/shop" className={styles.pill}>Explore the shop ↗</a></div>:<>
        <div className={styles.items}>{items.map(({line,product})=><article className={styles.item} key={product.slug}><a href={`/product/${product.slug}`}><img src={product.image} alt="" width="150" height="150" loading="lazy"/></a><div><span className="eyebrow">{product.collection.replace("-", " & ").toUpperCase()}</span><h2><a href={`/product/${product.slug}`}>{product.name}</a></h2><p>{price(product)} <small>each · indicative</small></p><div className={styles.quantity}><label htmlFor={`qty-${product.slug}`}>Quantity</label><input id={`qty-${product.slug}`} type="number" min="1" max="99" value={line.quantity} onChange={event=>update(product.slug,Number(event.target.value)||1)}/><button type="button" onClick={()=>update(product.slug,0)}>Remove</button></div></div></article>)}</div>
        <div className={styles.total}><span>Indicative {hasRange?"minimum":"total"}</span><strong>{money(knownMinimum)}</strong></div><p className={styles.caveat}>Prices are from the 16 November 2026 catalogue snapshot. The team confirms current prices, availability and any delivery charges before an order is placed.</p>
      </>}
    </section>
    {items.length>0&&<section aria-labelledby="send-heading" className={styles.send}><p className="eyebrow">ONE LAST LITTLE DETAIL</p><h2 id="send-heading">Let’s make it happen.</h2><p>Prepare a WhatsApp enquiry. Your phone will open WhatsApp; review the message and press send there.</p><form onSubmit={event=>{event.preventDefault();setPrepared(true)}}><label>Your name<input required maxLength={80} autoComplete="name" value={name} onChange={event=>{setName(event.target.value);setPrepared(false)}}/></label><label>Phone number<input required type="tel" minLength={7} maxLength={30} pattern="[+0-9 ()-]{7,30}" autoComplete="tel" value={phone} onChange={event=>{setPhone(event.target.value);setPrepared(false)}}/></label><label>What works for you?<select value={method} onChange={event=>{setMethod(event.target.value);setPrepared(false)}}><option>Pickup enquiry</option><option>Ask about delivery</option></select></label><label>Anything else? <span>(optional)</span><textarea maxLength={500} rows={3} value={notes} onChange={event=>{setNotes(event.target.value);setPrepared(false)}} placeholder="Date, occasion, flavour questions…"/></label><button type="submit" className={styles.pill}>Prepare request ↗</button></form>{prepared&&<div className={styles.result} role="status"><strong>Your request is ready.</strong><p>Send each group below. An order is only confirmed after the team replies.</p>{groups.map(group=><a key={group.key} href={link(group)} target="_blank" rel="noopener noreferrer">Message {contact[group.key].name} ({group.entries.length} {group.entries.length===1?"item":"items"}) ↗</a>)}</div>}</section>}
  </div>;
}
