"use client";
import { useEffect } from "react";
import { motionTokens } from "@/lib/design";

export function NarrativeMotion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let generation = 0;
    let cleanup: (() => void) | undefined;
    let observer: IntersectionObserver | undefined;
    const start = async () => {
      const current = generation;
      if (disposed || media.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || media.matches || current !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        document
          .querySelectorAll<HTMLElement>("#narrative [data-reveal]")
          .forEach((el) => {
            const type = el.dataset.reveal;
            const from =
              type === "image"
                ? { opacity: 0.8, scale: 1.035 }
                : { opacity: 0.85, y: type === "title" ? 14 : 12 };
            gsap.fromTo(el, from, {
              opacity: 1,
              scale: 1,
              y: 0,
              duration:
                type === "image"
                  ? motionTokens.duration.slow
                  : motionTokens.duration.base,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 94%", once: true },
            });
          });
      });
      cleanup = () => context.revert();
    };
    const observe = () => {
      generation++;
      observer?.disconnect();
      cleanup?.();
      cleanup = undefined;
      if (media.matches) return;
      const section = document.getElementById("narrative");
      if (!section) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer?.disconnect();
            void start();
          }
        },
        { rootMargin: "180px" },
      );
      observer.observe(section);
    };
    observe();
    media.addEventListener("change", observe);
    return () => {
      disposed = true;
      generation++;
      observer?.disconnect();
      cleanup?.();
      media.removeEventListener("change", observe);
    };
  }, []);
  return null;
}
