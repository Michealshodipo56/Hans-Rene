"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";

function Founder({ name, delay }: { name: string; delay: number }) {
  return (
    <Reveal
      delay={delay}
      y={14}
      margin="0px"
      className="text-center fs-12 font-semibold uppercase leading-15 tracking-[0.02em] text-[#2b1810] md:w-120"
    >
      <span className="block">Co-Founder</span>
      <span className="block">{name}</span>
    </Reveal>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-page">
      <div className="mx-auto max-w-480 px-16 pt-26 md:w-725 md:max-w-none md:px-0 md:pt-15">
        <div className="mx-auto flex items-center justify-between md:w-505">
          <Founder name="Hans Abrax" delay={0} />

          <Reveal y={10} delay={0.1} margin="0px">
            <motion.a
              href="#top"
              aria-label="Back to top"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="relative block font-display font-normal leading-none text-[#3a2013] fs-34"
            >
              <span className="inline-flex items-baseline">
                H
                <span className="mx-[-0.06em] -translate-y-[0.02em] fs-17 italic">
                  &amp;
                </span>
                R
              </span>
            </motion.a>
          </Reveal>

          <Founder name="René Abrax" delay={0.2} />
        </div>

        <p className="mt-15 pb-20 text-center fs-10 leading-12 text-body md:pb-17">
          © Hans &amp; René. All rights reserved.
        </p>
      </div>

      {/* wooden tabletop */}
      <div aria-hidden className="bg-wood h-42 md:h-50" />
    </footer>
  );
}
