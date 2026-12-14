"use client";

import { motion } from "motion/react";
import { useMotionEnv } from "@/components/motion/use-motion-env";

type Tone = "indigo" | "violet" | "sky";

const mix = (tone: Tone, pct: number) => `color-mix(in srgb, var(--color-glow-${tone}) ${pct}%, transparent)`;

/**
 * Site-wide "midnight" backdrop, fixed behind the content:
 * an indigo spotlight from the top, a faint violet glow low on the right,
 * and a fine dot grid that fades out toward the edges. Static: no animation,
 * so it costs nothing while scrolling.
 */
export function AuroraBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden">
      {/* Top spotlight */}
      <div
        className="absolute inset-x-0 top-0 h-[85vh]"
        style={{
          background: `radial-gradient(70% 60% at 50% -10%, ${mix("indigo", 22)}, ${mix("violet", 8)} 45%, transparent 75%)`,
        }}
      />
      {/* Low violet glow */}
      <div
        className="absolute -right-[15vw] -bottom-[25vh] size-[70vmax] rounded-full"
        style={{ background: `radial-gradient(closest-side, ${mix("violet", 10)}, transparent)` }}
      />
      {/* Dot grid, masked to fade toward the edges */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(rgb(255 255 255 / 0.09) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(80% 70% at 50% 30%, black, transparent)",
          WebkitMaskImage: "radial-gradient(80% 70% at 50% 30%, black, transparent)",
        }}
      />
    </div>
  );
}

/** A local glow placed inside a `relative` parent, e.g. behind the StratFlow mock. Drifts gently. */
export function Glow({ className, tone = "indigo", opacity = 0.16 }: { className: string; tone?: Tone; opacity?: number }) {
  const { ready, reduce } = useMotionEnv();
  const animate = ready && !reduce;
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full will-change-transform ${className}`}
      style={{ background: `radial-gradient(closest-side, ${mix(tone, 100)}, transparent)`, opacity }}
      animate={animate ? { x: [0, 24, 0], y: [0, -18, 0] } : { x: 0, y: 0 }}
      transition={animate ? { duration: 18, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
    />
  );
}
