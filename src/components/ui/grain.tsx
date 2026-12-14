"use client";

import { motion } from "motion/react";
import { useMotionEnv } from "@/components/motion/use-motion-env";

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -0.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Static film grain at 2.5%, faded in once on load. */
export function Grain() {
  const { ready } = useMotionEnv();
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 0.025 : 0 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none fixed inset-0 z-60 bg-size-[200px_200px] print:hidden"
      style={{ backgroundImage: NOISE }}
    />
  );
}
