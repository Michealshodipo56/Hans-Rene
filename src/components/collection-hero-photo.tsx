"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { collectionHeroImageSizes } from "@/lib/collection-hero";
import styles from "./collection-hero.module.css";

export function CollectionHeroPhoto({
  name,
  alt,
  product,
  sourceUrl,
}: {
  name: string;
  alt: string;
  product: string;
  sourceUrl: string;
}) {
  const [failed, setFailed] = useState(false);
  const [playful, setPlayful] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  preload(`/images/${name}-800.avif`, {
    as: "image",
    type: "image/avif",
    fetchPriority: "high",
    imageSrcSet: `/images/${name}-400.avif 400w, /images/${name}-640.avif 640w, /images/${name}-800.avif 800w`,
    imageSizes: collectionHeroImageSizes,
  });

  return (
    <>
      {failed ? (
        <div className={styles.photoFailure} role="status">
          <p>The photograph couldn’t load.</p>
          <button className="button" onClick={() => setFailed(false)}>
            Retry photograph
          </button>
          <a href={sourceUrl}>View {product} on the live store ↗</a>
        </div>
      ) : (
        <button
          className={`${styles.photoButton} ${playful ? styles.playful : ""}`}
          aria-label={`Give the ${product} photograph a gentle wobble`}
          onClick={() => {
            clearTimeout(timer.current);
            setPlayful(true);
            timer.current = setTimeout(() => setPlayful(false), 520);
          }}
        >
          <picture>
            <source
              type="image/avif"
              srcSet={`/images/${name}-400.avif 400w, /images/${name}-640.avif 640w, /images/${name}-800.avif 800w`}
              sizes={collectionHeroImageSizes}
            />
            <source
              type="image/webp"
              srcSet={`/images/${name}-400.webp 400w, /images/${name}-640.webp 640w, /images/${name}-800.webp 800w`}
              sizes={collectionHeroImageSizes}
            />
            <img
              src={`/images/${name}-hero-640.png`}
              srcSet={`/images/${name}-hero-400.png 400w, /images/${name}-hero-640.png 640w`}
              sizes={collectionHeroImageSizes}
              width={800}
              height={800}
              alt={alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onError={() => setFailed(true)}
            />
          </picture>
        </button>
      )}
    </>
  );
}
