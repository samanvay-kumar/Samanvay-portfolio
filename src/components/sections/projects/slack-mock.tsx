"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { stratflowDelivery as d } from "@/content/profile";
import { useMotionEnv } from "@/components/motion/use-motion-env";

/**
 * The signature moment: a StratFlow report landing in a mock #strategy channel,
 * line by line. Original UI, clearly a mock, no third-party branding.
 * Confidence values use --signal, risk flags --amber.
 */
export function SlackMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { ready, reduce } = useMotionEnv();
  const go = ready && (reduce || inView);

  /** Hidden → shown once in view; instant with reduced motion. */
  const step = (delay: number) => ({
    initial: { opacity: 0, y: 8 },
    animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
    transition: reduce ? { duration: 0 } : { delay, duration: 0.5 },
  });

  const lineStart = 0.75;
  const lineStep = 0.35;
  const afterLines = lineStart + d.lines.length * lineStep;

  return (
    <figure>
      <p className="sr-only">{d.srSummary}</p>
      <div
        ref={ref}
        aria-hidden="true"
        className="overflow-hidden rounded-lg border border-line bg-bg text-[0.875rem] leading-relaxed"
      >
        {/* Channel header */}
        <div className="flex h-11 items-center justify-between border-b border-line px-4">
          <span className="font-medium text-ink">{d.channel}</span>
          <span className="flex gap-1" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-1 rounded-full bg-muted/60" />
            ))}
          </span>
        </div>

        <div className="space-y-5 px-4 py-5">
          {/* Earlier messages, as quiet skeleton lines */}
          <div className="flex gap-3 opacity-60">
            <span className="size-9 shrink-0 rounded-md bg-elevated" />
            <span className="mt-1 flex-1 space-y-2">
              <span className="block h-2 w-24 rounded bg-line" />
              <span className="block h-2 w-3/4 rounded bg-line" />
            </span>
          </div>

          {/* StratFlow message */}
          <motion.div data-motion {...step(0.2)} className="flex gap-3">
            <span className="trace-label flex size-9 shrink-0 items-center justify-center rounded-md border border-line bg-elevated text-ink">
              SF
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-x-2">
                <span className="font-semibold text-ink">{d.bot}</span>
                <span className="trace-label rounded-sm border border-line px-1 text-muted">{d.botTag}</span>
                <span className="trace-label text-muted">{d.time}</span>
              </p>
              <p className="mt-1 font-medium text-ink">{d.title}</p>

              <ul className="mt-2 space-y-1.5">
                {d.lines.map((line, i) => (
                  <motion.li
                    key={line.text}
                    data-motion
                    {...step(lineStart + i * lineStep)}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-ink/90"
                  >
                    <span className="min-w-0">• {line.text}</span>
                    {line.confidence !== undefined && (
                      <span className="trace-label shrink-0 text-muted">
                        {d.confidenceLabel} <span className="text-signal">{line.confidence.toFixed(2)}</span>
                      </span>
                    )}
                    {line.risk && <span className="trace-label shrink-0 text-amber">{line.risk}</span>}
                  </motion.li>
                ))}
              </ul>

              <motion.div data-motion {...step(afterLines)} className="mt-4 flex flex-wrap items-center gap-2">
                {d.actions.map((a, i) => (
                  <span
                    key={a}
                    className={`rounded-md border px-3 py-1 text-[0.8125rem] ${
                      i === 0 ? "border-ink/60 text-ink" : "border-line text-muted"
                    }`}
                  >
                    {a}
                  </span>
                ))}
                <span className="trace-label ml-1 inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 text-muted">
                  <svg viewBox="0 0 12 14" className="h-3 w-2.5" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M1 1h6l4 4v8H1z M7 1v4h4" />
                  </svg>
                  {d.attachment}
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <figcaption className="trace-label mt-3 text-muted">{d.mockNote}</figcaption>
    </figure>
  );
}
