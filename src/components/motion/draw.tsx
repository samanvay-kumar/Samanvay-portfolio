"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useMotionEnv } from "./use-motion-env";

/** Draws its child left to right (scaleX) the first time it scrolls into view. */
export function Draw({ children, className = "", delay = 0.15 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ready, reduce } = useMotionEnv();
  return (
    <motion.span
      data-motion
      aria-hidden="true"
      className={`block origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      {...(ready && reduce ? { animate: { scaleX: 1 } } : {})}
      viewport={{ once: true, amount: 0.5 }}
      transition={reduce ? { duration: 0 } : { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}
