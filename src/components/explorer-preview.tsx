"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import {
  catalogueDate,
  productPrice,
  productUrl,
  type ExplorerProduct,
} from "@/data/explorer-catalogue";
import { motionTokens } from "@/lib/design";
import { ExplorerPhoto } from "./explorer-photo";
import { Arrow } from "./icons";
import styles from "./explorer.module.css";

export default function ExplorerPreview({
  product,
  open,
  onOpenChange,
  restoreFocus,
}: {
  product: ExplorerProduct;
  open: boolean;
  onOpenChange: (value: boolean) => void;
  restoreFocus: () => void;
}) {
  const reduced = useReducedMotion();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <LazyMotion features={domAnimation}>
        <Dialog.Portal>
          <Dialog.Overlay className={styles.overlay} />
          <Dialog.Content
            asChild
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              restoreFocus();
            }}
          >
            <m.div
              className={styles.dialog}
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : motionTokens.duration.base,
                ease: motionTokens.ease.out,
              }}
            >
              <Dialog.Close
                className={styles.close}
                aria-label="Close product preview"
              >
                ×
              </Dialog.Close>
              <div className={styles.dialogPhoto}>
                <ExplorerPhoto key={product.id} product={product} />
              </div>
              <div className={styles.dialogCopy}>
                <p className="eyebrow">
                  A CLOSER LOOK · {product.kind.toUpperCase()}
                </p>
                <Dialog.Title className={styles.dialogTitle}>
                  {product.name}
                </Dialog.Title>
                <Dialog.Description className={styles.description}>
                  {product.description}
                </Dialog.Description>
                <p className={styles.price}>{productPrice(product, true)}</p>
                <p className={styles.availability}>
                  {product.available
                    ? "Available in the catalogue"
                    : "Currently out of stock"}
                </p>
                {product.maxPrice && (
                  <p className={styles.dialogNote}>
                    Select your cake size in the official shop. Whole cakes are
                    collected from the Victoria Island bakery.
                  </p>
                )}
                <a className="button button-yellow" href={productUrl(product)}>
                  {product.available
                    ? "View in the official shop"
                    : "Check availability in the shop"}
                  <Arrow diagonal />
                </a>
                <p className={styles.dialogNote}>
                  Prices and availability checked {catalogueDate}. Final
                  options, fulfilment and payment are handled by the official
                  Hans & René shop.
                </p>
              </div>
            </m.div>
          </Dialog.Content>
        </Dialog.Portal>
      </LazyMotion>
    </Dialog.Root>
  );
}
