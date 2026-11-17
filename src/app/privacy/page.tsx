import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import styles from "../content-pages.module.css";
export const metadata = { title: "Privacy — Hans & René" };
export default function Privacy() {
  return <><Header/><main id="main" tabIndex={-1} className={styles.page}><p className="eyebrow">PRIVACY</p><h1>Your details<br/>matter.</h1><p>This preview does not accept accounts, payment details or orders. Product browsing happens here; calls, email, maps, WhatsApp and official purchase services open outside this site.</p><p>Before launch, Hans & René must supply and approve the complete privacy policy, including the handling of analytics, cookies and enquiries. For the current policy or a data request, please contact the team.</p><a className={styles.primaryLink} href="/contact">Contact Hans & René ↗</a></main><Footer/></>;
}
