"use client";

import { motion, useScroll, useTransform } from "motion/react";
import type { MouseEvent } from "react";
import { scrollToSection } from "@/lib/scroll";
import { useMotionEnv } from "@/components/motion/use-motion-env";

/**
 * Small "scroll" hint: a mouse outline whose wheel dot glides down and fades,
 * on a loop. Appears after the hero entrance, fades out once the reader starts
 * scrolling, and jumps to the next section on click. No loop with reduced motion.
 */
export function ScrollCue({ target = "about", delay = 0.9 }: { target?: string; delay?: number }) {
  const { ready, reduce } = useMotionEnv();
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 160], [1, 0]);
  const pointer = useTransform(scrollY, (y) => (y > 120 ? "none" : "auto"));

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    scrollToSection(target);
  };

  return (
    <motion.div
      style={reduce ? { pointerEvents: pointer } : { opacity: fade, pointerEvents: pointer }}
      // Pinned to the screen bottom; tablet/desktop only (on phones it would cover content, and touch users scroll by default).
      className="pointer-events-none fixed inset-x-0 bottom-8 z-30 hidden justify-center md:flex print:hidden"
    >
      <motion.a
        href={`#${target}`}
        onClick={onClick}
        aria-label="Scroll to the next section"
        data-motion
        initial={{ opacity: 0, y: -8 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={reduce ? { duration: 0 } : { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="group pointer-events-auto flex flex-col items-center gap-2 text-muted transition-colors duration-300 hover:text-ink"
      >
        <span className="relative flex h-8 w-5 justify-center rounded-full border border-current/60 transition-colors group-hover:border-ink">
          <motion.span
            aria-hidden="true"
            className="mt-1.5 block h-1.5 w-[3px] rounded-full bg-current"
            animate={ready && !reduce ? { y: [0, 0, 10], opacity: [0, 1, 0] } : { y: 0, opacity: 1 }}
            transition={
              ready && !reduce
                ? { duration: 1.6, times: [0, 0.2, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 0.3, delay: delay + 0.4 }
                : { duration: 0 }
            }
          />
        </span>
        <span className="trace-label text-[0.625rem] tracking-[0.18em] uppercase">Scroll</span>
      </motion.a>
    </motion.div>
  );
}
