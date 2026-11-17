"use client";
import { useState } from "react";
import styles from "@/app/service-pages.module.css";

const amounts=[5000,10000,15000,20000];
export function GiftCardBuilder(){
  const [amount,setAmount]=useState(10000),[other,setOther]=useState(false),[to,setTo]=useState(""),[from,setFrom]=useState(""),[message,setMessage]=useState("");
  const valid=Number.isFinite(amount)&&amount>0;
  const request=`Hello Hans & René! I would like to enquire about a gift card.\nAmount: ₦${amount.toLocaleString("en-NG")}\nRecipient: ${to.trim()||"To confirm"}\nFrom: ${from.trim()||"To confirm"}\nMessage: ${message.trim()||"None"}\nPlease confirm availability, issuance and how to complete the purchase. I understand this enquiry does not issue or pay for a card.`;
  const whatsapp=`https://wa.me/2348087773333?text=${encodeURIComponent(request)}`;
  return <div className={styles.giftBuilder}>
    <div className={styles.giftForm}><p className={styles.step}>01 / THE AMOUNT</p><div className={styles.amounts} role="group" aria-label="Gift card amount">{amounts.map(value=><button type="button" key={value} aria-pressed={!other&&amount===value} onClick={()=>{setAmount(value);setOther(false)}}>₦{value.toLocaleString("en-NG")}</button>)}<button type="button" aria-pressed={other} onClick={()=>setOther(true)}>Another amount</button></div>{other&&<label className={styles.otherAmount}>Amount in naira<input type="number" min="1" step="1" value={amount} onChange={e=>setAmount(Number(e.target.value))}/><small>Custom amounts are subject to confirmation at checkout.</small></label>}
      <p className={styles.step}>02 / THE PERSON</p><div className={styles.fieldPair}><label>Recipient’s name<input maxLength={80} value={to} onChange={e=>setTo(e.target.value)} placeholder="Their name"/></label><label>From<input maxLength={80} value={from} onChange={e=>setFrom(e.target.value)} placeholder="Your name"/></label></div><label>Little note <span>(optional)</span><textarea maxLength={500} rows={3} value={message} onChange={e=>setMessage(e.target.value)} placeholder="A little something just for you…"/></label><p className={styles.counter}>{message.length}/500 characters</p>
      <a className={`${styles.pill} ${!valid?styles.disabled:""}`} aria-disabled={!valid} tabIndex={valid?0:-1} href={valid?whatsapp:undefined} target="_blank" rel="noopener noreferrer">Ask about this card on WhatsApp ↗</a><p className={styles.handoff}>This opens a prepared enquiry to the team. The card is not issued or paid for here; the team must confirm the details and next steps.</p>
    </div>
    <div className={styles.giftPreview}><p className={styles.step}>YOUR CARD PREVIEW</p><div className={styles.previewCard}><span>HANS & RENÉ · SINCE 2010</span><strong>A little joy<br/>is coming your way.</strong><p>{to?`For ${to}`:"For someone sweet"}</p><b>₦{Number.isFinite(amount)?amount.toLocaleString("en-NG"):"0"}</b><small>{from?`From ${from}`:"From you"}</small></div>{message&&<p className={styles.previewMessage}>“{message}”</p>}<p className={styles.previewNote}>Digital preview only. The issued card design may differ.</p></div>
  </div>;
}
