"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-480 px-16 pt-34 md:w-643 md:max-w-none md:px-0 md:pt-27"
    >
      <Reveal y={16}>
        <h2
          id="reviews-heading"
          className="text-center fs-19 font-bold leading-22 tracking-[-0.015em] text-[#2b1810]"
        >
          What Our Customers Say
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-14 md:mt-14 md:grid-cols-2 md:gap-15">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="relative min-h-125 border border-line bg-[#f6eae0]/80 pb-14 pl-94 pr-10 pt-18 rad-22 shadow-[0_0.2rem_1rem_rgba(120,80,55,0.06)] transition-shadow duration-500 hover:shadow-[0_0.9rem_1.8rem_rgba(120,80,55,0.14)] md:h-125 md:pb-0"
          >
            <span className="absolute left-25 top-18 size-58 overflow-hidden rounded-full border-[0.18rem] border-[#ebd5c3] shadow-[0_0.3rem_0.8rem_rgba(80,45,25,0.18)]">
              <Image
                src={t.avatar}
                alt={t.name}
                width={240}
                height={240}
                sizes="60px"
                className="size-full object-cover"
              />
            </span>

            <div className="flex gap-1 text-star" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((s) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0, rotate: -40 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.12 + s * 0.07, type: "spring", stiffness: 300, damping: 14 }}
                >
                  <Star className="size-11 fill-current" strokeWidth={0} />
                </motion.span>
              ))}
            </div>

            <blockquote className="mt-9 fs-12 leading-16 tracking-[-0.018em] text-[#3a2216]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8 fs-12 font-semibold leading-16 text-[#2b1810]">
              – {t.name}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
