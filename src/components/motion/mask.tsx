"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import type { SectionHeading } from "@/content/profile";
import { useMotionEnv } from "./use-motion-env";

const EASE = [0.22, 1, 0.36, 1] as const;

/*
 * Masked text reveals: each word rises out of an overflow-hidden slot.
 * The slot is padded at the bottom (and pulled back with a negative margin)
 * so descenders aren't clipped. Server markup = hidden state; the noscript
 * rule clears the transform on [data-motion].
 */

/** Word list with spaces kept as separators; punctuation stays glued to its word. */
function words(text: string) {
  const out: { word: string; space: boolean }[] = [];
  {
    const parts = text.split(/(\s+)/);
    for (const p of parts) {
      if (!p) continue;
      if (/^\s+$/.test(p)) {
        if (out.length) out[out.length - 1].space = true;
        continue;
      }
      out.push({ word: p, space: false });
    }
  }
  return out;
}

/**
 * Section title whose words rise in sequence the first time it scrolls into view.
 */
export function MaskTitle({
  heading,
  stagger = 0.06,
  delay = 0,
}: {
  heading: SectionHeading;
  stagger?: number;
  delay?: number;
}) {
  const { ready, reduce } = useMotionEnv();
  const list = words(heading.title);
  return (
    <motion.span
      className="inline"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      {...(ready && reduce ? { animate: "show" } : {})}
      variants={{ hidden: {}, show: {} }}
    >
      {list.map((w, i) => (
        <Fragment key={i}>
          <motion.span
            className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom"
            variants={{ hidden: {}, show: {} }}
          >
            <motion.span
              data-motion
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "110%" },
                show: {
                  y: "0%",
                  transition: reduce ? { duration: 0 } : { duration: 0.75, delay: delay + i * stagger, ease: EASE },
                },
              }}
            >
              {w.word}
            </motion.span>
          </motion.span>
          {w.space && " "}
        </Fragment>
      ))}
    </motion.span>
  );
}
