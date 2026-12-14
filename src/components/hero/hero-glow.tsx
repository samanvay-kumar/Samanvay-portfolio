"use client";

import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { useMotionEnv } from "@/components/motion/use-motion-env";

/**
 * Aurora glow behind the name. On a fine
 * pointer it drifts toward the cursor (transform only); elsewhere it's static.
 */
export function HeroGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const { ready } = useMotionEnv();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ok =
      matchMedia("(pointer: fine)").matches &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;

    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const tick = () => {
      x += (tx - x) * 0.05;
      y += (ty - y) * 0.05;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      frame = Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      // Drift at most ~12% of the viewport from the resting point.
      tx = (e.clientX / innerWidth - 0.5) * innerWidth * 0.24;
      ty = (e.clientY / innerHeight - 0.5) * innerHeight * 0.24;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      data-motion
      initial={{ opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none absolute top-[10%] left-[-10%] size-[min(90vw,64rem)] lg:left-[5%]"
    >
      <div
        ref={ref}
        className="size-full rounded-full will-change-transform"
        style={{
          // Aurora: mint core fading through teal into blue, then transparent.
          background:
            "radial-gradient(closest-side, color-mix(in srgb, var(--color-glow-indigo) 16%, transparent), color-mix(in srgb, var(--color-glow-violet) 9%, transparent) 45%, color-mix(in srgb, var(--color-glow-violet) 5%, transparent) 70%, transparent)",
        }}
      />
    </motion.div>
  );
}
