"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MENU_ITEMS } from "@/lib/data";
import { PillButton } from "@/components/ui/pill-button";
import { Reveal } from "@/components/ui/reveal";

function Arrow({
  dir,
  disabled,
  onClick,
}: {
  dir: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = dir === "left" ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      type="button"
      aria-label={dir === "left" ? "Previous items" : "Next items"}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.12 }}
      whileTap={disabled ? undefined : { scale: 0.92 }}
      animate={{ opacity: disabled ? 0.45 : 1 }}
      className={`absolute top-56 z-10 grid size-37 place-items-center rounded-full bg-[#a8846b] text-[#fff4ea] shadow-[0_0.4rem_0.9rem_rgba(80,45,25,0.22)] ${
        dir === "left" ? "left-0 md:left-33" : "right-0 md:right-33"
      }`}
    >
      <Icon className="size-20" strokeWidth={2} />
    </motion.button>
  );
}

export function MenuHighlights() {
  const scroller = useRef<HTMLDivElement>(null);
  /** Scroll one card; wraps around at either end so both arrows stay live. */
  const go = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = (card?.getBoundingClientRect().width ?? 200) + gap;
    const max = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= max - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir === -1 && el.scrollLeft <= 4) {
      el.scrollTo({ left: max, behavior: "smooth" });
    } else {
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    }
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="mx-auto max-w-480 px-16 pt-30 md:w-725 md:max-w-none md:px-0 md:pt-20"
    >
      <Reveal y={16}>
        <h2
          id="menu-heading"
          className="flex gap-12 fs-19 font-bold leading-29 tracking-[-0.015em] text-[#2b1810] md:ml-58 md:gap-14"
        >
          <span>Menu</span>
          <span>Highlights</span>
        </h2>
      </Reveal>

      <div className="relative mt-14 flow-root md:mt-15 md:h-170">
        <Arrow dir="left" disabled={false} onClick={() => go(-1)} />
        <Arrow dir="right" disabled={false} onClick={() => go(1)} />

        <div
          ref={scroller}
          className="no-scrollbar -my-10 flex snap-x snap-mandatory gap-14 overflow-x-auto overscroll-x-contain px-26 py-10 md:ml-58 md:w-608 md:px-0"
        >
          {MENU_ITEMS.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -7 }}
              className="group relative h-170 w-[72%] shrink-0 snap-start overflow-hidden bg-card text-center rad-20 shadow-[0_0_0_rgba(0,0,0,0)] transition-shadow duration-500 hover:shadow-[0_1rem_1.8rem_rgba(110,70,45,0.18)] md:w-193"
            >
              <div className="relative h-84 bg-[linear-gradient(180deg,#e0cbbd_0%,#e3cfc0_100%)]">
                <motion.div
                  className="absolute bottom-0 left-1/2 w-124 -translate-x-1/2 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-2"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={item.w}
                    height={item.h}
                    sizes="150px"
                    className="h-auto w-full drop-shadow-[0_0.5rem_0.6rem_rgba(85,48,31,0.22)]"
                  />
                </motion.div>
              </div>

              <h3 className="mt-5 fs-18 font-semibold leading-22 text-[#2b1810]">
                {item.title}
              </h3>
              <p className="mt-1 fs-13 leading-15 text-muted">
                from {item.price}
              </p>
              <PillButton
                href="#"
                arrow
                className="mt-11 h-24 w-89 fs-13 font-normal"
                aria-label={`Shop ${item.title}`}
              >
                Shop
              </PillButton>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
