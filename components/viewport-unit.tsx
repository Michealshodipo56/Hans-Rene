"use client";

import { useLayoutEffect } from "react";

/**
 * Publishes `--vw` (1% of the viewport width *excluding* the scrollbar) so the
 * 725px reference artboard scales to exactly the visible width.
 */
export function ViewportUnit() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const set = () =>
      root.style.setProperty("--vw", `${root.clientWidth / 100}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(root);
    window.addEventListener("resize", set);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", set);
    };
  }, []);
  return null;
}
