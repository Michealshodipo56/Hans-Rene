"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";

export function Location() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="mx-auto max-w-480 px-16 pt-18 md:w-643 md:max-w-none md:px-0 md:pt-17"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col gap-14 overflow-hidden border border-line bg-[#ebd7c9] p-20 rad-20 md:block md:h-96 md:p-0"
      >
        {/* map texture, fading in from the right */}
        <div
          aria-hidden
          className="map-texture absolute inset-y-0 right-0 w-[68%] opacity-90 [mask-image:linear-gradient(90deg,transparent_0%,#000_55%)] md:w-[62%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(243,228,216,0.55),rgba(243,228,216,0)_55%)]"
        />

        {/* big pin */}
        <div className="relative z-10 md:absolute md:left-23 md:top-8">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <MapPin
              className="size-36 fill-[#9a6f52]/95 text-[#9a6f52] md:h-54 md:w-46"
              strokeWidth={1.2}
            />
            <span className="absolute left-1/2 top-[88%] -z-10 hidden h-4 w-22 -translate-x-1/2 rounded-full bg-[#7a4a2e]/20 blur-[0.15rem] md:block" />
          </motion.div>
        </div>

        <div className="relative z-10 md:absolute md:left-98 md:top-14">
          <h2
            id="location-heading"
            className="fs-20 font-bold leading-22 tracking-[-0.015em] text-ink"
          >
            Find a Location
            <br />
            Near You
          </h2>
          <p className="mt-6 max-w-270 fs-12 leading-14 text-body">
            Visit any of our stores and experience
            <br className="hidden md:block" /> Hans &amp; René in person.
          </p>
        </div>

        {/* small map marker */}
        <motion.span
          aria-hidden
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-405 top-48 z-10 hidden md:block"
        >
          <MapPin className="size-16 fill-[#9a6f52] text-[#9a6f52]" strokeWidth={1.4} />
          <span className="absolute inset-x-0 -bottom-2 mx-auto h-3 w-8 rounded-full bg-[#7a4a2e]/20 blur-[0.1rem]" />
        </motion.span>

        <PillButton
          href="#"
          arrow
          className="relative z-10 h-32 w-fit px-26 fs-14 font-medium md:absolute md:left-467 md:top-35 md:w-147 md:px-0"
        >
          Find Directions
        </PillButton>
      </motion.div>
    </section>
  );
}
