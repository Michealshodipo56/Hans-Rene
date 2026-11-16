"use client";
import { useRef, useState } from "react";
import { type ExplorerProduct, productUrl } from "@/data/explorer-catalogue";
import styles from "./explorer.module.css";

/** The parent keys this component by product. Old load/error events cannot affect the new selection. */
export function ExplorerPhoto({ product }: { product: ExplorerProduct }) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  return (
    <div
      className={styles.photoFrame}
      ref={frame}
      tabIndex={-1}
      role="group"
      aria-label={`${product.name} photograph`}
    >
      {status === "loading" && (
        <span className={styles.photoLoading} role="status">
          One sweet moment…
        </span>
      )}
      {status === "error" ? (
        <div className={styles.photoError} role="status">
          <span>We couldn’t load this photograph.</span>
          <button
            onClick={() => {
              setAttempt((n) => n + 1);
              setStatus("loading");
              frame.current?.focus({ preventScroll: true });
            }}
          >
            Try again
          </button>
          <a href={productUrl(product)}>See {product.name} in the shop ↗</a>
        </div>
      ) : (
        <picture
          key={attempt}
          className={status === "ready" ? styles.photoReady : undefined}
        >
          <source
            type="image/avif"
            srcSet={`/images/${product.image}-400.avif 400w, /images/${product.image}-640.avif 640w, /images/${product.image}-800.avif 800w`}
            sizes="(max-width: 767px) 76vw, (max-width: 1100px) 32vw, 400px"
          />
          <img
            src={`/images/${product.image}-800.webp`}
            srcSet={`/images/${product.image}-400.webp 400w, /images/${product.image}-640.webp 640w, /images/${product.image}-800.webp 800w`}
            sizes="(max-width: 767px) 76vw, (max-width: 1100px) 32vw, 400px"
            width={800}
            height={800}
            alt={product.alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("error")}
          />
        </picture>
      )}
    </div>
  );
}
