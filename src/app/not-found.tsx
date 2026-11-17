import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="error-page page-gutter" id="main" tabIndex={-1}>
        <p className="eyebrow">404 · A LITTLE DETOUR</p>
        <h1>
          This scoop
          <br />
          got away.
        </h1>
        <p>
          We couldn’t find that page. There’s plenty of sweetness back home.
        </p>
        <a href="/" className="button button-yellow">
          Back to the sweet life ↗
        </a>
      </main>
      <Footer />
    </>
  );
}
