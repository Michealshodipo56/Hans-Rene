"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  type Variants,
} from "framer-motion";
import { Crumb, FloatingImage } from "@/components/ui/floating-image";

const EASE = [0.22, 1, 0.36, 1] as const;

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.25 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 1.8,
      delay: 0.9,
      ease: EASE,
      onUpdate: (v) => (node.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>{`0${suffix}`}</span>;
}

function Stat({
  children,
  label,
  divider,
  narrow,
}: {
  children: ReactNode;
  label: ReactNode;
  divider?: boolean;
  narrow?: boolean;
}) {
  return (
    <motion.div
      variants={rise}
      className={`flex flex-col items-center justify-center text-center ${
        divider ? "border-x border-divider" : ""
      }`}
    >
      <div className="font-bold leading-none tracking-[-0.01em] text-ink">
        {children}
      </div>
      <div
        className={`mt-5 font-medium uppercase leading-[1.1] text-body fs-11 md:fs-12 ${
          narrow ? "max-w-80" : ""
        }`}
      >
        {label}
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="bg-hero grain relative isolate z-30 overflow-x-clip md:h-402"
    >
      {/* ------------------------------------------------ decorative food */}
      <FloatingImage
          src="/images/hero-cake-v3.png"
          width={1124}
          height={1399}
          priority
          sizes="(max-width:768px) 150px, 185px"
          className="-left-30 -top-34 z-30 w-150 md:-left-29 md:-top-50 md:w-185"
          rotate={-7}
          from={{ x: -70, y: -45, rotate: -12 }}
          delay={0.2}
          float={0}
          imgClassName="origin-top scale-y-[1.27] drop-shadow-[0_0.45rem_0.55rem_rgba(85,48,31,0.12)]"
        />
        <FloatingImage
          src="/images/hero-cookies-v3.png"
          width={1536}
          height={1024}
          priority
          sizes="(max-width:768px) 135px, 170px"
          className="-right-32 top-1 z-20 w-135 md:-right-20 md:-top-13 md:w-170"
          rotate={2}
          from={{ x: 75, y: -28, rotate: 8 }}
          delay={0.35}
          float={0}
          imgClassName="origin-top scale-y-[1.38] drop-shadow-[0_0.45rem_0.55rem_rgba(85,48,31,0.12)]"
        />
        <FloatingImage
          src="/images/hero-gelato-v3.png"
          width={1410}
          height={1116}
          priority
          sizes="(max-width:768px) 160px, 180px"
          className="-bottom-2 -left-44 z-10 w-160 md:bottom-auto md:-left-42 md:top-225 md:w-180"
          rotate={-1}
          from={{ x: -80, y: 50 }}
          delay={0.5}
          float={0}
          imgClassName="drop-shadow-[0_0.45rem_0.55rem_rgba(85,48,31,0.1)]"
        />
        <FloatingImage
          src="/images/hero-cupcake-v4.png"
          width={1179}
          height={1334}
          priority
          sizes="(max-width:768px) 125px, 148px"
          className="-bottom-2 -right-22 z-30 w-125 md:-right-16 md:-bottom-25 md:w-148"
          rotate={0}
          from={{ x: 80, y: 60 }}
          delay={0.6}
          float={0}
          imgClassName="drop-shadow-[0_0.45rem_0.55rem_rgba(85,48,31,0.1)]"
        />

        {/* crumbs & garnish */}
        <FloatingImage
          src="/images/choc-curls.webp"
          width={894}
          height={440}
          sizes="60px"
          className="right-45 top-142 z-10 hidden w-42 md:block"
          rotate={-22}
          from={{ y: 20, rotate: 20 }}
          delay={0.9}
          float={0}
        />
        <Crumb kind="choc" className="left-2 top-128 h-8 w-10 rotate-[24deg]" delay={0.1} amp={0} />
        <Crumb kind="nut" className="left-39 top-142 h-5 w-7 rotate-[-18deg]" delay={0.2} amp={0} />
        <Crumb kind="biscuit" className="left-12 top-166 h-8 w-10 rotate-[38deg]" delay={0.3} amp={0} />
        <Crumb kind="choc" className="left-27 top-172 h-9 w-11 rotate-[-12deg]" delay={0.4} amp={0} />
        <Crumb kind="pistachio" className="left-70 top-190 h-4 w-7 rotate-[20deg]" delay={0.5} amp={0} />
        <Crumb kind="nut" className="left-42 top-214 h-5 w-5" delay={0.6} amp={0} />
        <Crumb kind="pistachio" className="left-112 top-264 hidden h-5 w-8 rotate-[-22deg] md:block" delay={0.7} amp={0} />
        <Crumb kind="biscuit" className="left-83 top-302 hidden h-7 w-8 rotate-[35deg] md:block" delay={0.8} amp={0} />
        <Crumb kind="pistachio" className="left-132 top-324 hidden h-5 w-7 md:block" delay={0.9} amp={0} />

        <Crumb kind="choc" className="right-72 top-174 hidden h-5 w-8 rotate-[28deg] md:block" delay={0.2} amp={0} />
        <Crumb kind="nut" className="right-17 top-170 h-8 w-9 rotate-[-25deg]" delay={0.3} amp={0} />
        <Crumb kind="biscuit" className="right-5 top-194 h-7 w-10 rotate-[31deg]" delay={0.4} amp={0} />
        <Crumb kind="choc" className="right-36 top-214 h-8 w-9 rotate-[-18deg]" delay={0.5} amp={0} />
        <Crumb kind="nut" className="right-4 top-226 h-6 w-7" delay={0.6} amp={0} />
        <Crumb kind="biscuit" className="right-58 top-239 hidden h-5 w-7 rotate-[22deg] md:block" delay={0.7} amp={0} />
        <Crumb kind="choc" className="right-78 top-274 hidden h-6 w-7 rotate-[-28deg] md:block" delay={0.8} amp={0} />
        <Crumb kind="nut" className="right-105 top-317 hidden h-5 w-8 rotate-[18deg] md:block" delay={0.9} amp={0} />

        {/* ---------------------------------------------------- centre stack */}
        <motion.div
          variants={stack}
          initial="hidden"
          animate="show"
          className="relative z-20 mx-auto flex w-full max-w-725 flex-col items-center px-16 pt-44 pb-150 text-center md:h-402 md:w-725 md:max-w-none md:px-0 md:pt-28 md:pb-0"
        >
          <motion.p
            variants={rise}
            className="font-medium uppercase leading-20 tracking-[0.04em] text-ink fs-14 md:fs-17"
          >
            Welcome to
          </motion.p>

          <motion.h1
            variants={rise}
            className="mt-6 font-display font-medium leading-[0.96] tracking-[-0.037em] text-heading fs-58 md:mt-8 md:fs-82 md:leading-79 [word-spacing:-0.1em]"
          >
            Hans &amp; René
          </motion.h1>

          <motion.p
            variants={rise}
            className="mt-8 font-medium uppercase leading-20 text-body fs-12 tracking-[0.34em] md:mt-9 md:fs-16 md:tracking-[0.38em]"
          >
            <span className="pl-[0.34em]">Desserts &amp; Treats</span>
          </motion.p>

          <motion.div variants={rise} className="mt-18 md:mt-20">
            <motion.span
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 100%" }}
              className="inline-flex h-28 items-center rounded-full bg-[linear-gradient(90deg,#a6806a,#b38f78,#a6806a)] px-24 font-medium uppercase tracking-[0.16em] text-[#fbeee3] fs-11 md:h-31 md:px-32 md:fs-14"
            >
              Artisan Dessert Shop
            </motion.span>
          </motion.div>

          <motion.div
            variants={stack}
            className="mt-26 grid w-full max-w-340 grid-cols-3 items-stretch md:mt-31 md:h-50 md:w-528 md:max-w-none"
          >
            <Stat
              narrow
              label={
                <>
                  Sweet
                  <br />
                  Creations
                </>
              }
            >
              <span className="fs-22 md:fs-25">
                <CountUp to={100} suffix="+" />
              </span>
            </Stat>
            <Stat divider label="Fresh Daily">
              <span className="fs-17 md:fs-21">BAKED</span>
            </Stat>
            <Stat label="Ingredients">
              <span className="fs-17 md:fs-21">PREMIUM</span>
            </Stat>
          </motion.div>

          <motion.p
            variants={rise}
            className="mt-22 font-medium leading-20 text-ink fs-13 md:mt-30 md:fs-16"
          >
            Cakes <Dot /> Gelato <Dot /> Pastries <Dot /> Treats <Dot /> More
          </motion.p>
        </motion.div>

        {/* ------------------------------------------------------ bottom band */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 z-[15] h-20 bg-band md:h-27"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(255,235,215,0.10), rgba(0,0,0,0.12))",
          }}
        />
    </section>
  );
}

function Dot() {
  return <span className="mx-[0.28em] inline-block scale-90">•</span>;
}
