"use client";

import { MotionConfig, preloadFeatures } from "motion/react";
import { useEffect, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Site-wide Motion defaults: one easing curve, 700ms, and the user's
 * reduced-motion preference respected everywhere.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // `motion` fetches layout features on first use; load them while idle so
    // the first expand/collapse animates instead of snapping.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    idle(() => void preloadFeatures());
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: EASE, duration: 0.6 }}>
      {children}
    </MotionConfig>
  );
}
