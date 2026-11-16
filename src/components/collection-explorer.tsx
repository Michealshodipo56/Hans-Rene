"use client";
import { useReducer, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "motion/react";
import { collections, motionTokens, store } from "@/lib/design";
import {
  catalogueDate,
  collectionEditorial,
  productsFor,
  productPrice,
  productUrl,
  type CollectionName,
} from "@/data/explorer-catalogue";
import {
  explorerReducer,
  initialExplorerState,
  selectedProduct,
} from "@/lib/explorer-state";
import { ExplorerPhoto } from "./explorer-photo";
import { Arrow } from "./icons";
import styles from "./explorer.module.css";

const Preview = dynamic(() => import("./explorer-preview"), {
  ssr: false,
  loading: () => (
    <p className="sr-only" role="status">
      Opening product preview…
    </p>
  ),
});
export function CollectionExplorer() {
  const [state, dispatch] = useReducer(explorerReducer, initialExplorerState);
  const [previewMounted, setPreviewMounted] = useState(false),
    [previewOpen, setPreviewOpen] = useState(false);
  const previewTrigger = useRef<HTMLButtonElement>(null),
    tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const collection = collections.find((c) => c.name === state.collection)!;
  const product = selectedProduct(state),
    filter = state.filters[state.collection];
  const products = productsFor(state.collection, filter),
    index = products.findIndex((p) => p.id === product.id);
  const editorial = collectionEditorial[state.collection];
  const filters =
    state.collection === "Gelato"
      ? ["All", "Gelato", "Sorbet"]
      : state.collection === "Cakes"
        ? ["All", "Cakes", "Cupcakes"]
        : [];
  const transition = {
    duration: reduced ? 0 : motionTokens.duration.base,
    ease: motionTokens.ease.out,
  };
  function chooseCollection(name: CollectionName) {
    dispatch({ type: "collection", collection: name });
  }
  return (
    <LazyMotion features={domAnimation}>
      <div className={styles.explorer}>
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Dessert collections"
        >
          {collections.map((c, i) => (
            <button
              key={c.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`collection-tab-${c.name}`}
              aria-controls="explorer-panel"
              aria-selected={c.name === state.collection}
              tabIndex={c.name === state.collection ? 0 : -1}
              onClick={() => chooseCollection(c.name)}
              onKeyDown={(e) => {
                let next: number;
                if (e.key === "ArrowRight") next = (i + 1) % collections.length;
                else if (e.key === "ArrowLeft")
                  next = (i + collections.length - 1) % collections.length;
                else if (e.key === "Home") next = 0;
                else if (e.key === "End") next = collections.length - 1;
                else return;
                e.preventDefault();
                chooseCollection(collections[next].name);
                tabs.current[next]?.focus();
                tabs.current[next]?.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                  behavior: "instant",
                });
              }}
            >
              <span className={styles.tabIndex}>0{i + 1}</span>
              <span>{c.name}</span>
              <span className={styles.tabMark} aria-hidden="true">
                ↗
              </span>
            </button>
          ))}
        </div>
        <div
          id="explorer-panel"
          role="tabpanel"
          aria-labelledby={`collection-tab-${state.collection}`}
          tabIndex={0}
          className={styles.panel}
        >
          <div className={styles.surfaces} aria-hidden="true">
            {collections.map((c) => (
              <m.div
                key={c.name}
                className={styles.surface}
                style={{ background: c.color }}
                initial={false}
                animate={{ opacity: state.collection === c.name ? 1 : 0 }}
                transition={{
                  duration: reduced ? 0 : motionTokens.duration.base,
                }}
              />
            ))}
          </div>
          <div className={styles.counterTop}>
            <span>YOUR PERSONAL TASTING COUNTER</span>
            <span>
              {String(productsFor(state.collection).length).padStart(2, "0")}{" "}
              HANDPICKED FAVOURITES
            </span>
          </div>
          <div className={styles.stage}>
            <div className={styles.editorial}>
              <m.div
                key={state.collection}
                initial={{ opacity: 0.7, y: reduced ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={transition}
              >
                <p className={styles.collectionPoem}>{editorial.title}</p>
                <p className={styles.collectionCaption}>{editorial.caption}</p>
              </m.div>
              <div
                className={styles.filterRow}
                aria-label="Filter this collection"
              >
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    onClick={() => dispatch({ type: "filter", filter: f })}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <span className={styles.smallStar} aria-hidden="true">
                ✳
              </span>
            </div>
            <div className={styles.productStage}>
              <div className={styles.pictureStage}>
                <ExplorerPhoto key={product.id} product={product} />
                <span className={styles.roundLabel} aria-hidden="true">
                  MADE
                  <br />
                  FOR YOUR
                  <br />
                  <i>happy place.</i>
                </span>
              </div>
              <div className={styles.paging}>
                <button
                  type="button"
                  aria-label="Previous dessert"
                  onClick={() => dispatch({ type: "step", direction: -1 })}
                  disabled={products.length < 2}
                >
                  <span className={styles.previous}>
                    <Arrow />
                  </span>
                </button>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")} <i>/</i>{" "}
                  {String(products.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label="Next dessert"
                  onClick={() => dispatch({ type: "step", direction: 1 })}
                  disabled={products.length < 2}
                >
                  <Arrow />
                </button>
              </div>
            </div>
            <div className={styles.productCopy}>
              <AnimatePresence initial={false} mode="popLayout">
                <m.div
                  key={product.id}
                  initial={{ opacity: 0.65, x: reduced ? 0 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{
                    opacity: 0,
                    transition: {
                      duration: reduced ? 0 : motionTokens.duration.micro,
                    },
                  }}
                  transition={transition}
                  className={styles.copyInner}
                >
                  <p className="eyebrow">
                    {product.kind.toUpperCase()} · HANS & RENÉ
                  </p>
                  <h3>{product.name}</h3>
                  <p className={styles.description}>{product.description}</p>
                  <p className={styles.price}>{productPrice(product)}</p>
                  <p className={styles.availability}>
                    {product.available
                      ? "Available in the catalogue"
                      : "Currently out of stock"}
                  </p>
                </m.div>
              </AnimatePresence>
              <div className={styles.productActions}>
                <button
                  ref={previewTrigger}
                  type="button"
                  className="button button-yellow"
                  onClick={() => {
                    setPreviewMounted(true);
                    setPreviewOpen(true);
                  }}
                >
                  Take a closer look <span aria-hidden="true">＋</span>
                </button>
                <a className={styles.shopProduct} href={productUrl(product)}>
                  {product.available
                    ? "Find it in the shop"
                    : "Check availability"}{" "}
                  <Arrow diagonal />
                </a>
              </div>
            </div>
          </div>
          <div className={styles.counterBottom}>
            <div className={styles.productPicker}>
              <span className={styles.pickerLabel}>A LITTLE MORE TO LOVE</span>
              <div className={styles.thumbnails} aria-label="Choose a dessert">
                {products.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Choose ${p.name}`}
                    aria-pressed={product.id === p.id}
                    onClick={() => dispatch({ type: "product", id: p.id })}
                  >
                    <picture>
                      <source
                        type="image/avif"
                        srcSet={`/images/${p.image}-160.avif`}
                      />
                      <img
                        src={`/images/${p.image}-160.webp`}
                        alt=""
                        width={160}
                        height={160}
                        loading="lazy"
                      />
                    </picture>
                    <span>{p.name}</span>
                    <span className={styles.selectedDot} aria-hidden="true">
                      {product.id === p.id ? "●" : "○"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <a className={styles.browseLink} href={store + collection.href}>
              Explore all {collection.name.toLowerCase()}
              <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className={styles.snapshotNote}>
          <p>Made for discovering. Ordered through our official shop.</p>
          <p>Prices & availability checked {catalogueDate}.</p>
        </div>
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {state.collection}, {filter === "All" ? "all favourites" : filter}.{" "}
          {product.name}, {productPrice(product)}.{" "}
          {product.available
            ? "Available in the catalogue."
            : "Currently out of stock."}{" "}
          Dessert {index + 1} of {products.length}.
        </p>
        {previewMounted && (
          <Preview
            product={product}
            open={previewOpen}
            onOpenChange={setPreviewOpen}
            restoreFocus={() => previewTrigger.current?.focus()}
          />
        )}
      </div>
    </LazyMotion>
  );
}
