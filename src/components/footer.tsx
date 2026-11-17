import { Arrow } from "./icons";
import { BackToTop } from "./back-to-top";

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
          <a className="footer-cta" href="/shop">
            Find your next favourite <Arrow diagonal />
          </a>
        </div>
        <div className="footer-links">
          <div>
            <h3>The sweet life</h3>
            <a href="/shop">Our collection</a>
            <a href="/our-story">Our story</a>
            <a href="/events">Events & celebrations</a>
            <a href="/gift-card">Gift a little joy</a>
            <a href="/cart">Your request bag</a>
          </div>
          <div>
            <h3>Come say hello</h3>
            <a href="/stores">Find a gelateria</a>
            <a href="/contact">Contact us</a>
            <a href="/faqs">A few sweet answers</a>
            <a href="/contact">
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
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <BackToTop />
      </div>
    </footer>
  );
}
