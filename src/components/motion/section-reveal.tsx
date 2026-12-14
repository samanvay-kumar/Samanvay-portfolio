"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { useMotionEnv } from "./use-motion-env";

const EASE = [0.22, 1, 0.36, 1] as const;

const variants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

/**
 * Section-wise reveal: the first time a section scrolls into view it fades in
 * and rises 40px over 0.9s. It plays once and never reverses.
 *
 * - Reduced motion: shown immediately, no movement.
 * - Hydration-safe: server and first client render share the hidden state.
 * - No JS: a <noscript> rule in the root layout forces [data-motion] visible.
 */
export function SectionReveal({ children }: { children: ReactNode }) {
  const { ready, reduce } = useMotionEnv();
  return (
    <motion.div
      data-motion
      variants={variants}
      initial="hidden"
      whileInView="show"
      {...(ready && reduce ? { animate: "show" } : {})}
      // Trigger once ~10% of the section is visible, slightly before it's fully on screen.
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -10% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.9, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
