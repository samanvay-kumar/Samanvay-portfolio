"use client";

import { usePathname } from "next/navigation";
import { spans } from "@/content/profile";
import { useActiveSpan, useTraceTransform } from "./use-trace";

/** Page scroll progress: a 2px gradient bar pinned to the very top. */
export function ScrollProgress() {
  const ref = useTraceTransform<HTMLDivElement>((s) => `scaleX(${s.page})`);
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[55] h-[2px] print:hidden">
      <div
        ref={ref}
        className="h-full origin-left bg-gradient-to-r from-glow-indigo via-glow-violet to-signal will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/** Current span name, shown in the header below the lg breakpoint (home page only). */
export function CurrentSpan() {
  const active = useActiveSpan();
  if (usePathname() !== "/") return null;
  const span = spans[active];
  return (
    <p className="trace-label truncate lg:hidden">
      <span className="text-ink tabular-nums">{span.index}</span>{" "}
      <span className="text-muted">{span.name}</span>
    </p>
  );
}
