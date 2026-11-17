"use client";

import { useEffect } from "react";

export function CollectionHeroMotion({ id }: { id: string }) {
  useEffect(() => {
    const hero = document.getElementById(id);
    if (!hero) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const compact = window.matchMedia("(max-width: 767px)");
    let disposed = false;
    let generation = 0;
    let frame = 0;
    let visible = true;
    let scrollStarted = false;
    let revert: (() => void) | undefined;

    const setRunning = () => {
      hero.dataset.running = String(visible && !document.hidden && !reduced.matches);
    };
    const resetPointer = () => {
      cancelAnimationFrame(frame);
      hero.style.setProperty("--pointer-x", "0");
      hero.style.setProperty("--pointer-y", "0");
    };
    const pointer = (event: PointerEvent) => {
      if (reduced.matches || !fine.matches || !visible) return;
      const rect = hero.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        hero.style.setProperty("--pointer-x", String(x));
        hero.style.setProperty("--pointer-y", String(y));
      });
    };
    const scroll = async () => {
      if (scrollStarted || reduced.matches || compact.matches || disposed) return;
      scrollStarted = true;
      const current = generation;
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (disposed || reduced.matches || compact.matches || generation !== current) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          hero.querySelectorAll<HTMLElement>("[data-scroll-drift]").forEach((layer) => {
            gsap.to(layer, {
              yPercent: Number(layer.dataset.scrollDrift),
              ease: "none",
              scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 0.5,
              },
            });
          });
        }, hero);
        revert = () => context.revert();
      } catch {
        // The static, server-rendered composition remains fully usable.
        scrollStarted = false;
      }
    };
    const preferences = () => {
      generation++;
      revert?.();
      revert = undefined;
      scrollStarted = false;
      resetPointer();
      setRunning();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      setRunning();
      if (!visible) resetPointer();
    });
    observer.observe(hero);
    setRunning();
    hero.addEventListener("pointermove", pointer);
    hero.addEventListener("pointerleave", resetPointer);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", setRunning);
    reduced.addEventListener("change", preferences);
    compact.addEventListener("change", preferences);
    fine.addEventListener("change", resetPointer);
    return () => {
      disposed = true;
      generation++;
      observer.disconnect();
      revert?.();
      resetPointer();
      delete hero.dataset.running;
      hero.removeEventListener("pointermove", pointer);
      hero.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", setRunning);
      reduced.removeEventListener("change", preferences);
      compact.removeEventListener("change", preferences);
      fine.removeEventListener("change", resetPointer);
    };
  }, [id]);
  return null;
}
