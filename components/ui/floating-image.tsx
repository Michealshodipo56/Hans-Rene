"use client";

import Image from "next/image";
import {
  createContext,
  useContext,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

/* --------------------------------------------------------------------------
   Pointer parallax context — a section publishes its pointer position
   (-0.5 … 0.5) and any <FloatingImage depth> inside reacts to it.
   -------------------------------------------------------------------------- */
type Pointer = { x: MotionValue<number>; y: MotionValue<number> } | null;
export const PointerContext = createContext<Pointer>(null);

type FloatingImageProps = {
  src: string;
  alt?: string;
  width: number;
  height: number;
  /** Positioning + sizing classes for the (absolute) wrapper */
  className?: string;
  /** Resting rotation (deg) */
  rotate?: number;
  /** Entrance offset */
  from?: { x?: number; y?: number; rotate?: number; scale?: number };
  delay?: number;
  /** Pointer parallax strength in px (0 disables) */
  depth?: number;
  /** Idle bobbing amplitude in px (0 disables) */
  float?: number;
  floatDuration?: number;
  priority?: boolean;
  sizes?: string;
  shadow?: boolean;
  /** Trigger entrance on scroll instead of mount */
  inView?: boolean;
  style?: CSSProperties;
  imgClassName?: string;
  children?: ReactNode;
};

export function FloatingImage({
  src,
  alt = "",
  width,
  height,
  className,
  rotate = 0,
  from,
  delay = 0,
  depth = 0,
  float = 0,
  floatDuration = 5,
  priority,
  sizes = "(max-width: 768px) 40vw, 320px",
  shadow = true,
  inView = false,
  style,
  imgClassName,
  children,
}: FloatingImageProps) {
  const pointer = useContext(PointerContext);

  return (
    <div className={cn("absolute", className)} style={style}>
      <motion.div
        className="size-full"
        initial={{
          opacity: 0,
          x: from?.x ?? 0,
          y: from?.y ?? 28,
          rotate: (from?.rotate ?? 0) + rotate,
          scale: from?.scale ?? 0.88,
        }}
        {...(inView
          ? {
              whileInView: { opacity: 1, x: 0, y: 0, rotate, scale: 1 },
              viewport: { once: true, margin: "0px 0px -10% 0px" },
            }
          : { animate: { opacity: 1, x: 0, y: 0, rotate, scale: 1 } })}
        transition={{
          duration: 1.3,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Parallax pointer={pointer} depth={depth}>
          <motion.div
            className="size-full"
            animate={
              float
                ? { y: [0, -float, 0], rotate: [0, float / 5, 0] }
                : undefined
            }
            transition={{
              duration: floatDuration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay + 1.2,
            }}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              priority={priority}
              sizes={sizes}
              draggable={false}
              className={cn(
                "h-auto w-full",
                shadow &&
                  "drop-shadow-[0_0.8rem_1.1rem_rgba(85,48,31,0.18)]",
                imgClassName,
              )}
            />
            {children}
          </motion.div>
        </Parallax>
      </motion.div>
    </div>
  );
}

function Parallax({
  pointer,
  depth,
  children,
}: {
  pointer: Pointer;
  depth: number;
  children: ReactNode;
}) {
  // Hooks must run unconditionally — fall back to a static value when there
  // is no pointer provider or no depth.
  const fallback = useSpring(0);
  const px = pointer?.x ?? fallback;
  const py = pointer?.y ?? fallback;
  const x = useTransform(px, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(py, [-0.5, 0.5], [-depth, depth]);
  if (!depth || !pointer) return <div className="size-full">{children}</div>;
  return (
    <motion.div className="size-full" style={{ x, y }}>
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
   Tiny decorative crumbs — dots of pistachio, hazelnut and chocolate
   -------------------------------------------------------------------------- */
const CRUMB_COLORS = {
  choc: "bg-[radial-gradient(circle_at_30%_30%,#8a5535,#4a2a18)]",
  nut: "bg-[radial-gradient(circle_at_30%_30%,#e2b873,#b07f3c)]",
  pistachio: "bg-[radial-gradient(circle_at_30%_30%,#b3bc6a,#6f7a3a)]",
  biscuit: "bg-[radial-gradient(circle_at_30%_30%,#d9a56c,#a8703c)]",
} as const;

export function Crumb({
  kind = "choc",
  className,
  delay = 0,
  amp = 6,
  duration = 4.5,
}: {
  kind?: keyof typeof CRUMB_COLORS;
  className?: string;
  delay?: number;
  amp?: number;
  duration?: number;
}) {
  return (
    <motion.span
      aria-hidden
      className={cn(
        "pointer-events-none absolute block rounded-[45%_55%_50%_50%]",
        CRUMB_COLORS[kind],
        className,
      )}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: amp ? [0, -amp, 0] : 0,
      }}
      transition={{
        opacity: { duration: 0.6, delay: delay + 0.6 },
        scale: { duration: 0.6, delay: delay + 0.6 },
        y: amp
          ? { duration, repeat: Infinity, ease: "easeInOut", delay }
          : { duration: 0 },
      }}
    />
  );
}
