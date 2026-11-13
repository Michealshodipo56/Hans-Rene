"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  /** Deep chocolate — "Shop Now" */
  dark: "bg-brown-deep text-on-dark",
  /** Mid caramel — menu "Shop", "Find Directions", "Explore Now" */
  caramel: "bg-[#9a6f52] text-on-dark",
  /** Translucent cream on dark surfaces — "Learn More" */
  glass: "bg-[#fff0e4]/20 text-on-dark backdrop-blur-[2px]",
  /** Muted tan — nav "Sign In" */
  sign: "bg-[#a9876f] text-on-dark/90",
} as const;

type PillButtonProps = Omit<HTMLMotionProps<"a">, "children"> & {
  children?: ReactNode;
  variant?: keyof typeof VARIANTS;
  arrow?: boolean;
};

export function PillButton({
  variant = "caramel",
  arrow = false,
  className,
  children,
  ...rest
}: PillButtonProps) {
  return (
    <motion.a
      whileHover={{ scale: 1.045, y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center gap-6 whitespace-nowrap rounded-full font-medium select-none",
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          strokeWidth={2}
          className="size-[1.05em] transition-transform duration-300 ease-out group-hover:translate-x-3"
        />
      )}
    </motion.a>
  );
}
