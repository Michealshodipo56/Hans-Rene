import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EventEnquiry } from "@/components/event-enquiry";
import styles from "../service-pages.module.css";

export const metadata = { title: "Events & Celebrations — Hans & René", description: "Bring Hans & René gelato and sweet treats to your next event." };

export default function Events() {
  return <><Header/><main id="main" tabIndex={-1}>
    <section className={styles.eventHero}>
      <div className={styles.eventHeroCopy}>
        <p className="eyebrow">PLANNING AN EVENT?</p>
        <h1>Let’s sweeten<br/><em>it up.</em></h1>
        <p>Gelato, desserts and little moments of joy for the people you love. Tell us what you’re planning and the events team will help shape the menu.</p>
        <a className={styles.pill} href="#enquire">Plan with us ↗</a>
      </div>
      <div className={styles.eventHeroImage}><img src="/images/events-menu-official.webp" width="1000" height="1000" alt="Hans & René dessert served for an event" fetchPriority="high"/></div>
      <span className={styles.eventStamp}>MADE FOR<br/>SWEET MOMENTS</span>
    </section>
    <section className={styles.eventOffer} aria-labelledby="event-menu-title">
      <div><p className="eyebrow">THE EVENTS MENU</p><h2 id="event-menu-title">A little something<br/>for everyone.</h2><p>The team caters gelato, plated desserts and sweet treats. The live FAQ also lists cotton candy, hot dogs, popcorn, soft serve gelato and slush for events. Ask for the current menu and availability for your date.</p><a href="mailto:events@hansandrene.com?subject=Request%20for%20Hans%20%26%20Ren%C3%A9%20events%20menu" className={styles.textLink}>Request the current events menu ↗</a></div>
      <div className={styles.eventOfferImage}><img src="/images/shared-gelato-800.webp" width="800" height="800" alt="Hans & René gelato ready to share" loading="lazy"/></div>
    </section>
    <section className={styles.eventBooking} id="enquire" aria-labelledby="enquire-title"><div className={styles.bookingIntro}><p className="eyebrow">BOOK THE SWEET LIFE</p><h2 id="enquire-title">Tell us about<br/>your occasion.</h2><p>This prepares an enquiry for the events team. Your date and booking are confirmed only after they reply.</p><div className={styles.contactMethods}><a href="tel:+2348184287617">Call events · 0818 428 7617 ↗</a><a href="https://wa.me/2349091635707" target="_blank" rel="noopener noreferrer">Chat with events on WhatsApp ↗</a><a href="mailto:events@hansandrene.com">events@hansandrene.com ↗</a></div></div><EventEnquiry/></section>
    <section className={styles.eventNext}><p className="eyebrow">A LITTLE EXTRA JOY</p><h2>Make it a cake day, too.</h2><p>Find a celebration cake or a box of little treats to go with your event.</p><div><a href="/cakes">Explore cakes ↗</a><a href="/cupcakes">Explore cupcakes ↗</a></div></section>
  </main><Footer/></>;
}
