import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GiftCardBuilder } from "@/components/gift-card-builder";
import styles from "../service-pages.module.css";

export const metadata = { title: "Gift Card — Hans & René", description: "Give the gift of Hans & René gelato, cakes and sweet treats." };

export default function GiftCard() {
  return <><Header/><main id="main" tabIndex={-1}>
    <section className={styles.giftHero}><div><p className="eyebrow">A LITTLE JOY, WRAPPED UP</p><h1>Give them<br/><em>something sweet.</em></h1><p>For birthdays, thank-yous and just-because days. Choose a Hans & René gift card and make their next sweet moment theirs.</p><a href="#make-a-card" className={styles.pill}>Make a card ↗</a></div><img src="/images/gift-cards-official.webp" width="1536" height="480" alt="Hans & René printed gift cards among gelato flavours" fetchPriority="high"/></section>
    <section id="make-a-card" className={styles.giftSection} aria-labelledby="gift-title"><div className={styles.giftIntro}><p className="eyebrow">GIVE A LITTLE JOY</p><h2 id="gift-title">Pick the sweet details.</h2><p>The live store offers ₦5,000, ₦10,000, ₦15,000 and ₦20,000 gift cards, with an option to enter another amount. Add a recipient and message to preview your idea.</p><p className={styles.giftCaveat}>This preview does not issue or charge for a card. Complete payment and delivery details in the official checkout; you will need to enter your choices there again.</p></div><GiftCardBuilder/></section>
    <section className={styles.giftFooter}><p className="eyebrow">A GIFT FOR EVERY SWEET TOOTH</p><h2>Let them choose their joy.</h2><a href="/shop" className={styles.textLink}>Explore what they could enjoy ↗</a></section>
  </main><Footer/></>;
}
