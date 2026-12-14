"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** Pulls its child slightly toward the cursor on fine pointers. */
export function Magnetic({ children, strength = 0.25, max = 8 }: { children: ReactNode; strength?: number; max?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  const enabled = () =>
    matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || !enabled()) return;
    const r = el.getBoundingClientRect();
    const clamp = (v: number) => Math.max(-max, Math.min(max, v));
    const dx = clamp((e.clientX - (r.left + r.width / 2)) * strength);
    const dy = clamp((e.clientY - (r.top + r.height / 2)) * strength);
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="inline-block transition-transform duration-500 ease-out-expo"
    >
      {children}
    </span>
  );
}
