"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PROMO_TABS } from "@/lib/data";
import { PillButton } from "@/components/ui/pill-button";
import { Crumb } from "@/components/ui/floating-image";

const EASE = [0.22, 1, 0.36, 1] as const;

const TAB_COPY: Record<(typeof PROMO_TABS)[number], string> = {
  Shop: "Shop cakes, gelato & pastries",
  Bestsellers: "Cakes, Gelato, Pastries & More",
  "New Arrivals": "Fresh from the oven this week",
  About: "Crafted by Hans & René",
};

/** Shared scroll-linked parallax progress for a banner. */
function useBannerParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  return { ref, progress: scrollYProgress };
}

function BannerFrame({
  className,
  children,
  bannerRef,
}: {
  className: string;
  children: ReactNode;
  bannerRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <motion.article
      ref={bannerRef}
      initial={{
        opacity: 0,
        y: 40,
        clipPath: "inset(0% 0% 100% 0% round 1.0625rem)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0% round 1.0625rem)",
      }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.15, ease: EASE }}
      className={`relative overflow-hidden rad-17 ${className}`}
    >
      {children}
    </motion.article>
  );
}

function Parallax({
  progress,
  range = [14, -14],
  className,
  children,
  from = { x: 70, rotate: 4 },
  delay = 0.25,
}: {
  progress: MotionValue<number>;
  range?: [number, number];
  className: string;
  children: ReactNode;
  from?: { x?: number; rotate?: number };
  delay?: number;
}) {
  const y = useTransform(progress, [0, 1], range);
  return (
    <motion.div className={`absolute ${className}`} style={{ y }}>
      <motion.div
        initial={{ opacity: 0, x: from.x ?? 0, rotate: from.rotate ?? 0, scale: 0.92 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 1.3, delay, ease: EASE }}
        className="size-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Lines({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } } }}
    >
      {children}
    </motion.div>
  );
}

function Line({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        variants={{
          hidden: { y: "105%", opacity: 0 },
          show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
        }}
        className={`block ${className ?? ""}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

function FadeUp({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- Banner 1 */
function DessertCollection() {
  const { ref, progress } = useBannerParallax();
  const [tab, setTab] = useState<(typeof PROMO_TABS)[number]>("Bestsellers");

  return (
    <BannerFrame
      bannerRef={ref}
      className="bg-banner-tan min-h-236 md:h-206 md:min-h-0"
    >
      {/* tabs */}
      <div
        role="tablist"
        aria-label="Collection filters"
        className="relative z-20 flex items-center gap-6 px-16 pt-14 text-[#fbeee3] md:absolute md:left-110 md:top-9 md:gap-8 md:px-0 md:pt-0"
      >
        {PROMO_TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className="relative h-22 px-10 fs-12 font-medium md:px-11 md:fs-13"
          >
            {tab === t && (
              <motion.span
                layoutId="promo-tab"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#d9bba3]/80"
              />
            )}
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>

      {/* copy */}
      <div className="relative z-10 px-22 pb-40 pt-18 text-[#f9eadd] md:absolute md:left-44 md:top-44 md:p-0">
        <Lines>
          <h2 className="font-display font-medium uppercase tracking-[-0.03em]">
            <Line className="fs-26 leading-30 md:fs-34 md:leading-38">The</Line>
            <Line className="fs-36 leading-34 md:fs-45 md:leading-40">Dessert</Line>
            <Line className="fs-36 leading-34 md:fs-45 md:leading-40">Collection</Line>
          </h2>
          <FadeUp className="mt-8 min-h-18 fs-13 leading-18 md:fs-14">
            <AnimatePresence mode="wait">
              <motion.p
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                {TAB_COPY[tab]}
              </motion.p>
            </AnimatePresence>
          </FadeUp>
        </Lines>
      </div>

      {/* imagery */}
      <Parallax
        progress={progress}
        className="-right-60 bottom-2 z-0 w-190 md:bottom-4 md:right-4 md:w-270"
      >
        <Image
          src="/images/banner-cake.webp"
          alt="Red velvet layer cake with strawberries"
          width={900}
          height={636}
          sizes="(max-width:768px) 230px, 280px"
          className="h-auto w-full drop-shadow-[0_1rem_1.2rem_rgba(60,28,16,0.35)]"
        />
      </Parallax>
      <Parallax
        progress={progress}
        range={[-24, 22]}
        from={{ x: 30, rotate: 40 }}
        delay={0.6}
        className="bottom-14 left-[58%] z-10 hidden w-36 md:left-365 md:block"
      >
        <Image
          src="/images/strawberry.webp"
          alt=""
          width={777}
          height={798}
          sizes="40px"
          className="h-auto w-full rotate-[18deg] drop-shadow-[0_0.5rem_0.6rem_rgba(60,28,16,0.35)]"
        />
      </Parallax>
      <Crumb kind="nut" className="left-398 top-110 hidden size-6 md:block" delay={0.2} />
      <Crumb kind="nut" className="left-[44%] top-30 size-5 md:left-420 md:top-62" delay={0.8} amp={8} />
    </BannerFrame>
  );
}

/* ---------------------------------------------------------------- Banner 2 */
function SignatureTreats() {
  const { ref, progress } = useBannerParallax();
  return (
    <BannerFrame
      bannerRef={ref}
      className="bg-banner-cream min-h-190 md:h-162 md:min-h-0"
    >
      <div aria-hidden className="ribbon absolute inset-0 opacity-90" />

      <div className="relative z-10 px-22 py-28 text-[#3e2418] md:absolute md:left-62 md:top-16 md:p-0">
        <Lines>
          <h2 className="font-display font-medium uppercase tracking-[-0.03em]">
            <Line className="fs-22 leading-26 md:fs-26 md:leading-30">Our</Line>
            <Line className="fs-32 leading-32 md:fs-40 md:leading-36">Signature</Line>
            <Line className="fs-32 leading-32 md:fs-39 md:leading-35">Treats</Line>
          </h2>
          <FadeUp className="mt-8 fs-13 leading-18 md:fs-14">
            Curated sweets, baked fresh.
          </FadeUp>
        </Lines>
      </div>

      <Parallax
        progress={progress}
        range={[16, -16]}
        from={{ x: 60, rotate: 0 }}
        className="-right-30 -top-6 w-160 md:left-388 md:right-auto md:-top-18 md:w-226"
      >
        <Image
          src="/images/banner-choc-gelato.webp"
          alt="Chocolate gelato with hazelnut and pistachio"
          width={845}
          height={900}
          sizes="(max-width:768px) 160px, 200px"
          className="h-auto w-full drop-shadow-[0_1rem_1.2rem_rgba(60,28,16,0.3)]"
        />
      </Parallax>
      <Crumb kind="pistachio" className="left-[52%] top-130 size-8 md:left-377 md:top-120" delay={0.1} />
      <Crumb kind="nut" className="right-60 top-60 size-6 md:left-636 md:right-auto md:top-62" delay={0.5} amp={8} />
      <Crumb kind="pistachio" className="right-24 top-96 size-6 md:left-654 md:right-auto md:top-100" delay={0.9} />
    </BannerFrame>
  );
}

/* ---------------------------------------------------------------- Banner 3 */
function ExclusiveCreations() {
  const { ref, progress } = useBannerParallax();
  return (
    <BannerFrame
      bannerRef={ref}
      className="bg-banner-blush min-h-210 md:h-188 md:min-h-0"
    >
      <Parallax
        progress={progress}
        range={[14, -14]}
        from={{ x: -70, rotate: -3 }}
        className="-left-24 bottom-0 w-210 md:left-30 md:-bottom-24 md:w-322"
      >
        <Image
          src="/images/banner-cupcakes.webp"
          alt="Pink and chocolate cupcakes"
          width={900}
          height={617}
          sizes="(max-width:768px) 210px, 280px"
          className="h-auto w-full drop-shadow-[0_1rem_1.2rem_rgba(60,28,16,0.28)]"
        />
      </Parallax>
      <Crumb kind="nut" className="left-[44%] top-26 size-6 md:left-300 md:top-26" delay={0.2} />
      <Crumb kind="nut" className="left-[36%] top-44 size-5 md:left-262 md:top-50" delay={0.7} />
      <Crumb kind="biscuit" className="left-[48%] top-72 size-5 md:left-358 md:top-70" delay={0.4} />
      <Crumb kind="nut" className="left-14 top-120 size-5 md:left-24 md:top-118" delay={0.9} />

      <div className="relative z-10 ml-auto w-[55%] px-16 py-26 text-[#3e2418] md:absolute md:left-423 md:top-14 md:ml-0 md:w-240 md:p-0">
        <Lines>
          <h2 className="font-display font-medium uppercase tracking-[-0.025em]">
            <Line className="fs-26 leading-28 md:fs-37 md:leading-35">Exclusive</Line>
            <Line className="fs-26 leading-28 md:fs-37 md:leading-35">Creations</Line>
          </h2>
          <FadeUp className="mt-10 fs-13 leading-18 md:mt-12 md:fs-14 md:leading-19">
            Limited treats,
            <br />
            seasonal flavors.
          </FadeUp>
          <FadeUp className="mt-14 md:mt-14">
            <PillButton
              href="#menu"
              variant="caramel"
              arrow
              className="h-28 px-18 fs-13 font-medium md:w-145 md:px-0 md:fs-13"
            >
              Explore Now
            </PillButton>
          </FadeUp>
        </Lines>
      </div>
    </BannerFrame>
  );
}

export function Promotions() {
  return (
    <section
      id="collection"
      aria-label="Featured collections"
      className="relative mx-auto flex max-w-480 flex-col gap-13 px-16 pt-14 md:w-683 md:max-w-none md:px-0 md:pt-13"
    >
      <DessertCollection />
      <SignatureTreats />
      <ExclusiveCreations />
    </section>
  );
}
