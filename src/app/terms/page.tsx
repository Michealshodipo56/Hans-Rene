import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import styles from "../content-pages.module.css";
export const metadata = { title: "Terms — Hans & René" };
export default function Terms() {
  return <><Header/><main id="main" tabIndex={-1} className={styles.page}><p className="eyebrow">TERMS</p><h1>Good things,<br/>clearly said.</h1><p>Prices and availability shown here are a dated catalogue snapshot. The team confirms the final price, fulfilment and terms when an order is placed through its existing purchase service.</p><p>These are preview notes, not the brand’s full terms of sale. Hans & René must supply and approve the complete terms before this site launches as a commerce destination.</p><a className={styles.primaryLink} href="/contact">Ask the team ↗</a></main><Footer/></>;
}
