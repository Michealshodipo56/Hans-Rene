import { Arrow } from "./icons";
import { BackToTop } from "./back-to-top";
import { store } from "@/lib/design";

export function Footer() {
  return (
    <footer className="site-footer page-gutter">
      <div className="footer-top">
        <div>
          <p className="eyebrow">HANS & RENÉ · SINCE 2010</p>
          <h2>
            Life tastes
            <br />
            better with a little joy.
          </h2>
          <a className="footer-cta" href={store + "shop/"}>
            Find your next favourite <Arrow diagonal />
          </a>
        </div>
        <div className="footer-links">
          <div>
            <h3>The sweet life</h3>
            <a href="/#collection">Our collection</a>
            <a href="/#our-story">Our story</a>
            <a href="/#celebrations">Events & celebrations</a>
            <a href={store + "product/gift-card/"}>Gift a little joy</a>
          </div>
          <div>
            <h3>Come say hello</h3>
            <a href="/#locations">Find a gelateria</a>
            <a href={store + "contact-us/"}>Contact us</a>
            <a href={store + "faqs/"}>A few sweet answers</a>
            <a href={store + "communication-preferences/"}>
              The inside scoop <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Hans & René</span>
        <span className="footer-made">
          Made in Nigeria. With a whole lot of heart.
        </span>
        <a href={store + "privacy-policy/"}>Privacy</a>
        <a href={store + "terms-conditions/"}>Terms</a>
        <BackToTop />
      </div>
    </footer>
  );
}
