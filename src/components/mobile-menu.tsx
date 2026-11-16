"use client";
import * as Dialog from "@radix-ui/react-dialog";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "motion/react";
import { Arrow } from "./icons";
import { motionTokens, store, shopCategories, collectionHref } from "@/lib/design";
const navigation = [
  { label: "The sweet shop", href: "/#products" },
  { label: "The collection", href: "/#collection" },
  { label: "Our story", href: "/#our-story" },
  { label: "Find a gelateria", href: "/#locations" },
];
export default function MobileMenu({
  open,
  onOpenChange,
  restoreFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restoreFocus: () => void;
}) {
  const reduced = useReducedMotion();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <LazyMotion features={domAnimation}>
        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay forceMount asChild>
                <m.div
                  className="menu-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reduced ? 0 : motionTokens.duration.micro,
                  }}
                />
              </Dialog.Overlay>
              <Dialog.Content
                forceMount
                onCloseAutoFocus={(e) => {
                  e.preventDefault();
                  restoreFocus();
                }}
                asChild
              >
                <m.div
                  className="mobile-menu"
                  initial={{ opacity: 0, y: reduced ? 0 : -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -12 }}
                  transition={{
                    duration: reduced ? 0 : motionTokens.duration.base,
                    ease: motionTokens.ease.out,
                  }}
                >
                  <div className="menu-heading">
                    <Dialog.Title>The sweet life awaits.</Dialog.Title>
                    <Dialog.Close
                      className="menu-close"
                      aria-label="Close navigation"
                    >
                      ×
                    </Dialog.Close>
                  </div>
                  <Dialog.Description className="sr-only">
                    Explore our collections or visit the official Hans and René
                    store.
                  </Dialog.Description>
                  <nav aria-label="Mobile navigation">
                    {navigation.map((item, i) => (
                      <a
                        href={item.href}
                        key={item.label}
                        onClick={() => onOpenChange(false)}
                      >
                        <span className="menu-index">0{i + 1}</span>
                        {item.label}
                        <Arrow diagonal={item.href.startsWith("http")} />
                      </a>
                    ))}
                  </nav>
                  <div className="menu-categories">
                    <p className="eyebrow">SHOP BY CRAVING</p>
                    <div>
                      {shopCategories.map((c) => (
                        <a
                          href={collectionHref(c.href)}
                          key={c.name}
                          onClick={() => onOpenChange(false)}
                        >
                          {c.name}
                          <Arrow diagonal />
                        </a>
                      ))}
                    </div>
                  </div>
                  <a className="button button-yellow" href={store + "shop/"}>
                    Visit the official shop <Arrow diagonal />
                  </a>
                  <p className="menu-footnote">
                    Made in Nigeria. Enjoyed one happy bite at a time.
                  </p>
                </m.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </LazyMotion>
    </Dialog.Root>
  );
}
