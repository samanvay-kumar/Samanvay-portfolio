import type { ReactNode } from "react";
import {
  chrome,
  spans,
  type SectionHeading,
  type Span,
} from "@/content/profile";
import { Leader } from "./leader";
import { Draw } from "@/components/motion/draw";
import { MaskTitle } from "@/components/motion/mask";
import { SectionReveal } from "@/components/motion/section-reveal";

/** `02 — experience ··············· span 3/8` */
export function SpanMeta({
  span,
  className = "",
}: {
  span: Span;
  className?: string;
}) {
  const n = spans.findIndex((s) => s.id === span.id) + 1;
  return (
    <div
      className={`trace-label flex items-center gap-3 text-muted ${className}`}
    >
      <span className="text-ink tabular-nums">{span.index}</span>
      <span aria-hidden="true">—</span>
      <span className="text-ink">{span.name}</span>
      <Draw className="min-w-6 flex-1">
        <Leader />
      </Draw>
      <span>{chrome.spanCount(n, spans.length)}</span>
    </div>
  );
}

/** Section wrapper: landmark, focus target for in-page nav, span header and title. */
export function Section({
  span,
  heading,
  lead,
  children,
  className = "",
}: {
  span: Span;
  heading?: SectionHeading;
  /** Optional line between the span header and the title. */
  lead?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const titleId = `${span.id}-title`;
  return (
    <section
      id={span.id}
      tabIndex={-1}
      aria-labelledby={heading ? titleId : undefined}
      aria-label={heading ? undefined : span.name}
      className={`px-5 py-20 sm:px-8 md:py-28 ${className}`}
    >
      <SectionReveal>
        <SpanMeta span={span} className="mb-10 md:mb-14" />
        {lead}
        {heading && (
          <h2
            id={titleId}
            className="mb-10 font-sans text-section font-semibold tracking-[-0.035em] md:mb-14"
          >
            <MaskTitle heading={heading} />
          </h2>
        )}
        {children}
      </SectionReveal>
    </section>
  );
}
