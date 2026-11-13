"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Hans & René lockup — mustard disc with a heavy old-style serif wordmark
 * overlapping its lower-left edge.
 */
export function Logo({
  className,
  title = "Hans & René",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <motion.span
      whileHover={{ scale: 1.06, rotate: -2 }}
      transition={{ type: "spring", stiffness: 380, damping: 18 }}
      className={cn("relative inline-block", className)}
    >
      <svg
        viewBox="0 0 96 62"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={title}
        className="h-full w-auto overflow-visible"
      >
        <title>{title}</title>
        <circle cx="62" cy="26" r="25.5" fill="#F5C400" />
        <g
          fill="#1A120C"
          fontFamily="var(--font-source-serif), 'Source Serif 4', Georgia, serif"
          fontWeight="800"
        >
          <text x="0" y="36" fontSize="23" letterSpacing="-0.9">
            Hans
          </text>
          <text x="0" y="56" fontSize="13" letterSpacing="-0.1">
            &amp;
          </text>
          <text x="14" y="56" fontSize="23" letterSpacing="-0.95">
            René
          </text>
        </g>
      </svg>
    </motion.span>
  );
}
