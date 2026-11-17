import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StoreExplorer } from "@/components/store-explorer";
import styles from "../service-pages.module.css";

export const metadata = { title: "Find a Gelateria — Hans & René", description: "Find Hans & René gelaterias and the bakery in Lagos and Abuja." };
export default function Stores() { return <><Header/><main id="main" tabIndex={-1} className={styles.storesPage}><div className={styles.storesIntro}><p className="eyebrow">LAGOS & ABUJA</p><h1>Come say<br/><em>hello.</em></h1><p>There’s a little sweet spot waiting for you. Browse the gelaterias, find the bakery for cake pickup, and get directions to the door.</p><img src="/images/location-official.webp" width="768" height="461" alt="Hans & René gelato counter in Lagos"/></div><StoreExplorer/><section className={styles.curbside}><p className="eyebrow">CAN’T COME TO US?</p><h2>Sweetness can come to you.</h2><p>The live site lists curbside pickup and delivery for selected Lagos Island locations. Call the team to confirm coverage, availability and delivery options.</p><a href="tel:+2349044435286">Call curbside · 0904 443 5286 ↗</a></section></main><Footer/></>; }
