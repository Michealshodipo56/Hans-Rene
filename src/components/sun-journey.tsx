"use client";
import { useEffect, useRef } from "react";

/** GSAP is the sole owner of the shared disc's transform. */
export function SunJourney() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let generation = 0;
    let cleanup: (() => void) | undefined;
    async function setup() {
      const current = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (media.matches || disposed) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || media.matches || current !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      const disc = ref.current,
        start = document.getElementById("sun-start"),
        end = document.getElementById("sun-end"),
        section = document.getElementById("collection");
      if (!disc || !start || !end || !section) return;
      const offset = () => {
        const a = start.getBoundingClientRect(),
          b = end.getBoundingClientRect();
        return {
          x: b.x + b.width / 2 - a.x - a.width / 2,
          y: b.y + b.height / 2 - a.y - a.height / 2,
          scale: b.width / a.width,
        };
      };
      const ctx = gsap.context(() => {
        gsap.to(disc, {
          x: () => offset().x,
          y: () => offset().y,
          scale: () => offset().scale,
          rotation: 30,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top 24%",
            scrub: 0.25,
            invalidateOnRefresh: true,
          },
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      document.fonts.ready.then(() => {
        if (!disposed) refresh();
      });
      window.addEventListener("resize", refresh);
      cleanup = () => {
        window.removeEventListener("resize", refresh);
        ctx.revert();
      };
    }
    // Load scroll orchestration when a visitor starts scrolling, after the hero paint.
    const start = () => {
      void setup();
    };
    if (window.scrollY > 0) start();
    else
      window.addEventListener("scroll", start, { once: true, passive: true });
    media.addEventListener("change", setup);
    return () => {
      disposed = true;
      generation++;
      window.removeEventListener("scroll", start);
      media.removeEventListener("change", setup);
      cleanup?.();
    };
  }, []);
  return (
    <div className="sun-origin" id="sun-start" aria-hidden="true">
      <div className="shared-sun" ref={ref}>
        <span>
          GOOD THINGS
          <br />
          COME IN
          <br />
          <i>sweet moments.</i>
        </span>
        <svg viewBox="0 0 24 24" width="22" height="22">
          <path
            d="M12 3v18M3 12h18M6 6l12 12M6 18 18 6"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </div>
  );
}
