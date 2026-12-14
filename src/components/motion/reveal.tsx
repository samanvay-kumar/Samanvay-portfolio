"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { useMotionEnv } from "./use-motion-env";

/*
 * `initial` is always "hidden" so server and client render the same markup.
 * Normal: enter once when scrolled into view. Reduced motion: shown at once
 * with zero duration. Without JS a <noscript> rule reveals [data-motion].
 */

const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

/** Props for an element that enters once when scrolled into view. */
export function useEntrance(amount = 0.15) {
  const { ready, reduce } = useMotionEnv();
  return {
    reduce,
    props: {
      initial: "hidden",
      whileInView: "show",
      // Start a little before the element is fully on screen, so nothing waits on the reader.
      viewport: { once: true, amount, margin: "0px 0px -5% 0px" },
      ...(ready && reduce ? { animate: "show" } : {}),
    } as const,
  };
}

/** Fades and lifts its children once, the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  amount = 0.15,
  className,
}: {
  children: ReactNode;
  delay?: number;
  /** Share of the element that must be visible; keep it low for tall blocks. */
  amount?: number;
  className?: string;
}) {
  const { reduce, props } = useEntrance(amount);
  return (
    <motion.div
      data-motion
      className={className}
      variants={reveal}
      {...props}
      transition={reduce ? { duration: 0 } : { delay }}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its <StaggerItem> children into view (40–80ms). */
export function Stagger({
  children,
  className,
  stagger = 0.06,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  amount?: number;
}) {
  const { reduce, props } = useEntrance(amount);
  return (
    <motion.div
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : stagger } } }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const { reduce } = useMotionEnv();
  const props = {
    "data-motion": true,
    className,
    variants: reveal,
    transition: reduce ? { duration: 0 } : undefined,
  };
  return as === "li" ? <motion.li {...props}>{children}</motion.li> : <motion.div {...props}>{children}</motion.div>;
}
