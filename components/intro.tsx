"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Cake, Clock3, Croissant, Heart, IceCreamCone, MapPin, ShoppingBag } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { Phone } from "@/components/phone";
import { PillButton } from "@/components/ui/pill-button";
import { Crumb, FloatingImage } from "@/components/ui/floating-image";

const ICONS = { gelato: IceCreamCone, cake: Cake, pastry: Croissant } as const;
const QUICK = [ShoppingBag, MapPin, Heart] as const;
const PANEL_LABELS = ["Social", "Our story", "Visit us"] as const;

function Progress({ active }: { active: number }) {
  return (
    <div className={`absolute bottom-18 left-1/2 z-40 flex -translate-x-1/2 items-center gap-8 rounded-full bg-[#fff7ef]/80 px-12 py-7 shadow-soft backdrop-blur-md transition-opacity duration-500 ${active === 0 ? "pointer-events-none opacity-0" : "opacity-100"}`}>
      {PANEL_LABELS.map((label, index) => (
        <div key={label} className="flex items-center gap-5">
          <span className={`block rounded-full transition-all duration-500 ${active === index ? "h-5 w-22 bg-brown-dark" : "size-5 bg-brown-light"}`} />
          <span className="hidden fs-10 font-medium text-body md:block">{label}</span>
        </div>
      ))}
    </div>
  );
}

function SocialPanel() {
  return (
    <article className="relative h-full w-screen shrink-0 overflow-hidden bg-page">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[linear-gradient(180deg,rgba(111,73,50,.13),transparent)]" />
      <div className="intro-stage relative mx-auto h-full max-w-[1120px] md:h-461 md:w-725 md:max-w-none">
        <div className="absolute left-18 top-30 z-30 md:left-39 md:top-31">
          <PillButton href="#menu" variant="dark" className="h-34 w-118 fs-14 font-medium shadow-[0_0.4rem_0.9rem_rgba(80,45,25,.22)]">Shop Now</PillButton>
          <div className="mt-16 flex gap-10">
            {QUICK.map((Icon, index) => (
              <motion.button key={index} whileHover={{ y: -3, scale: 1.06 }} whileTap={{ scale: 0.95 }} aria-label={["Bag", "Locations", "Favourites"][index]} className="grid size-32 place-items-center bg-[#cba88c]/80 text-[#fff4ea] rad-7">
                <Icon className="size-15" strokeWidth={1.7} />
              </motion.button>
            ))}
          </div>
        </div>

        <div className="absolute left-1/2 top-1/2 z-30 -translate-x-[72%] -translate-y-1/2 md:left-91 md:top-22 md:translate-x-0 md:translate-y-0">
          <Phone />
        </div>

        <div className="absolute left-404 top-34 z-20 hidden md:block">
          <h2 className="fs-25 font-bold tracking-[-.03em] text-ink">Our Categories</h2>
          <ul className="mt-12 flex gap-8">
            {CATEGORIES.map((category) => {
              const Icon = ICONS[category.icon];
              return <li key={category.label}><a href="#menu" className="inline-flex h-36 items-center gap-6 rounded-full bg-chip px-15 fs-13 font-medium text-on-dark transition-transform hover:-translate-y-2"><Icon className="size-14" strokeWidth={1.6} />{category.label}</a></li>;
            })}
          </ul>
        </div>

        <div className="absolute left-308 top-143 hidden h-238 w-166 overflow-hidden rad-12 shadow-soft md:block">
          <Image src="/images/intro-gelato-photo-v1.png" alt="Strawberry gelato in a white bowl" fill sizes="260px" className="object-cover" />
        </div>

        <div className="absolute left-485 top-143 hidden h-238 w-240 overflow-hidden rounded-l-[1rem] bg-about text-on-dark shadow-soft md:block">
          <div className="relative px-23 pt-29">
            <span className="inline-flex rounded-full bg-[#553523]/90 px-16 py-8 fs-14 font-semibold">About us</span>
            <p className="mt-17 w-190 fs-14 leading-[1.42] text-[#fff0e4]">A dessert shop dedicated to crafting sweet experiences, from artisanal gelato to freshly baked treats.</p>
            <span className="mt-18 inline-flex items-center gap-7 rounded-full bg-white/14 px-15 py-9 fs-13 font-semibold">Learn More <ArrowRight className="size-14" /></span>
          </div>
        </div>

        <FloatingImage src="/images/strawberry.webp" width={777} height={798} sizes="100px" className="z-10 hidden w-88 md:left-10 md:top-300 md:block" rotate={-12} from={{ x: -30, y: 20, rotate: -24 }} inView delay={0.25} float={0} />
        <FloatingImage src="/images/choc-curls.webp" width={894} height={440} sizes="80px" className="z-10 hidden w-64 md:left-26 md:top-176 md:block" rotate={-24} from={{ x: -20, y: -12, rotate: -35 }} inView delay={0.35} float={0} />
        <Crumb kind="nut" className="left-113 top-160 z-10 hidden h-8 w-9 rotate-[24deg] md:block" delay={0.2} amp={0} />
        <Crumb kind="choc" className="left-126 top-221 z-10 hidden h-7 w-8 rotate-[-18deg] md:block" delay={0.3} amp={0} />
        <Crumb kind="choc" className="left-98 top-262 z-10 hidden h-6 w-7 rotate-[35deg] md:block" delay={0.4} amp={0} />
      </div>
    </article>
  );
}

function StoryPanel() {
  return (
    <article className="relative h-full w-screen shrink-0 overflow-hidden bg-[#8e624b] text-on-dark">
      <div className="mx-auto grid h-full max-w-[1120px] grid-cols-1 items-center gap-30 px-24 md:w-725 md:max-w-none md:grid-cols-[.82fr_1.18fr] md:px-32">
        <div className="relative z-10 max-w-280">
          <span className="fs-11 font-semibold uppercase tracking-[.22em] text-[#f0cdb5]">Our story</span>
          <h2 className="mt-12 font-display fs-48 font-medium leading-[.94] tracking-[-.04em] md:fs-58">Made for slow, sweet moments.</h2>
          <p className="mt-20 fs-15 leading-[1.55] text-[#fff0e5]/90">From small-batch gelato to hand-finished cakes, every counter at Hans &amp; René is designed around discovery, craft and warm hospitality.</p>
          <div className="mt-25 flex gap-24 border-t border-white/20 pt-18">
            <div><strong className="block fs-22">100+</strong><span className="fs-10 uppercase tracking-[.12em] text-[#f0cdb5]">Creations</span></div>
            <div><strong className="block fs-22">Daily</strong><span className="fs-10 uppercase tracking-[.12em] text-[#f0cdb5]">Fresh batches</span></div>
          </div>
        </div>
        <div className="relative h-[62vh] min-h-320 overflow-hidden rounded-[1.5rem] shadow-[0_1.4rem_3rem_rgba(48,23,12,.35)]">
          <Image src="/images/location-3.jpg" alt="A colorful selection of Hans & René gelato" fill sizes="(max-width:768px) 90vw, 56vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(40,17,8,.72))]" />
          <p className="absolute bottom-20 left-22 right-22 fs-13 leading-[1.35] text-white/95">A changing selection of classics, seasonal flavors and playful signatures.</p>
        </div>
      </div>
    </article>
  );
}

function VisitPanel() {
  return (
    <article className="relative h-full w-screen shrink-0 overflow-hidden bg-[#f0ddcf] text-ink">
      <div className="mx-auto grid h-full max-w-[1120px] grid-cols-1 items-center gap-26 px-24 md:w-725 md:max-w-none md:grid-cols-[1.15fr_.85fr] md:px-32">
        <div className="relative h-[60vh] min-h-310 overflow-hidden rounded-[1.5rem] bg-[#d8bba6] shadow-soft">
          <Image src="/images/location-3.jpg" alt="Hans & René gelato display counter" fill sizes="(max-width:768px) 90vw, 58vw" className="object-cover" />
          <div className="absolute left-20 top-20 rounded-full bg-[#fff8f1]/90 px-13 py-8 fs-11 font-semibold text-body backdrop-blur">Inside Hans &amp; René</div>
        </div>
        <div className="max-w-255">
          <span className="fs-11 font-semibold uppercase tracking-[.22em] text-brown">Come by</span>
          <h2 className="mt-12 font-display fs-47 font-medium leading-[.94] tracking-[-.04em]">Find your new favorite.</h2>
          <p className="mt-18 fs-14 leading-[1.5] text-body">Visit a Hans &amp; René location for scoops, slices and fresh pastries served all day.</p>
          <div className="mt-22 space-y-10">
            <div className="flex items-center gap-11 rounded-xl bg-white/55 px-14 py-12"><MapPin className="size-18 text-brown-dark" /><span className="fs-12 font-semibold">Multiple Lagos locations</span></div>
            <div className="flex items-center gap-11 rounded-xl bg-white/55 px-14 py-12"><Clock3 className="size-18 text-brown-dark" /><span className="fs-12 font-semibold">Open daily</span></div>
          </div>
          <PillButton href="#location" variant="dark" arrow className="mt-22 h-36 px-18 fs-13">Find Directions</PillButton>
        </div>
      </div>
    </article>
  );
}

export function Intro() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-200vw"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => setActive(Math.min(2, Math.floor(latest * 3))));

  return (
    <section ref={sectionRef} id="categories" className="relative h-[300vh] bg-page">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-[300vw] will-change-transform">
          <SocialPanel /><StoryPanel /><VisitPanel />
        </motion.div>
        <Progress active={active} />
      </div>
    </section>
  );
}
