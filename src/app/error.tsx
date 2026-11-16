"use client";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="error-page page-gutter">
      <p className="eyebrow">A SMALL HICCUP</p>
      <h1>
        Let’s try
        <br />
        another scoop.
      </h1>
      <p>Something didn’t load as expected.</p>
      <button className="button button-yellow" onClick={reset}>
        Try again
      </button>
      <a href="https://hansandrene.com/shop/">Visit our official shop ↗</a>
    </main>
  );
}
