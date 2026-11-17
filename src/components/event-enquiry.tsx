"use client";
import { useState } from "react";
import styles from "@/app/service-pages.module.css";

type Details = { name:string; email:string; eventType:string; date:string; city:string; guests:string; notes:string };
const empty:Details = { name:"", email:"", eventType:"", date:"", city:"", guests:"", notes:"" };
export function EventEnquiry() {
  const [details,setDetails]=useState<Details>(empty);
  const [prepared,setPrepared]=useState(false);
  const update=(field:keyof Details,value:string)=>{setDetails(current=>({...current,[field]:value}));setPrepared(false)};
  const message=`Hello Hans & René Events! I'd like to enquire about an event.\nName: ${details.name}\nEmail: ${details.email}\nOccasion: ${details.eventType}\nDate: ${details.date}\nCity / venue: ${details.city}\nGuests: ${details.guests}\nDetails: ${details.notes||"Please share the events menu and available options."}`;
  const whatsapp=`https://wa.me/2349091635707?text=${encodeURIComponent(message)}`;
  const email=`mailto:events@hansandrene.com?subject=${encodeURIComponent(`Event enquiry — ${details.eventType} on ${details.date}`)}&body=${encodeURIComponent(message)}`;
  return <form className={styles.enquiryForm} onSubmit={event=>{event.preventDefault();setPrepared(true)}}>
    <div className={styles.fieldPair}><label>Your name<input required maxLength={80} autoComplete="name" value={details.name} onChange={e=>update("name",e.target.value)}/></label><label>Email<input required type="email" autoComplete="email" value={details.email} onChange={e=>update("email",e.target.value)}/></label></div>
    <div className={styles.fieldPair}><label>Occasion<select required value={details.eventType} onChange={e=>update("eventType",e.target.value)}><option value="">Choose an occasion</option><option>Birthday</option><option>Wedding</option><option>Corporate event</option><option>Other celebration</option></select></label><label>Event date<input required type="date" value={details.date} onChange={e=>update("date",e.target.value)}/></label></div>
    <div className={styles.fieldPair}><label>City or venue<input required maxLength={120} placeholder="Lagos, Abuja…" value={details.city} onChange={e=>update("city",e.target.value)}/></label><label>Approximate guests<input required type="number" min="1" max="100000" value={details.guests} onChange={e=>update("guests",e.target.value)}/></label></div>
    <label>What are you dreaming of?<textarea maxLength={600} rows={4} value={details.notes} onChange={e=>update("notes",e.target.value)} placeholder="Gelato cart, plated desserts, a little of everything…"/></label>
    <button type="submit" className={styles.pill}>Prepare enquiry ↗</button>
    {prepared&&<div className={styles.formResult} role="status"><strong>Your enquiry is ready.</strong><p>Choose how to send it. Your booking is not confirmed until the team responds.</p><div><a href={whatsapp} target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a><a href={email}>Send via email ↗</a></div></div>}
  </form>;
}
