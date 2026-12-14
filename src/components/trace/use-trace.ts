"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { getTraceState, subscribeTrace, type TraceState } from "@/lib/trace-store";

/** Index of the active span. Re-renders only when it changes. */
export function useActiveSpan() {
  return useSyncExternalStore(
    (cb) => subscribeTrace(cb),
    () => getTraceState().active,
    () => 0,
  );
}

/**
 * Binds a per-frame trace value to an element's transform, without re-rendering.
 * Returns the ref to attach.
 */
export function useTraceTransform<T extends HTMLElement>(
  toTransform: (state: TraceState) => string,
) {
  const ref = useRef<T>(null);
  const fn = useRef(toTransform);
  useEffect(() => {
    fn.current = toTransform;
  });
  useEffect(
    () =>
      subscribeTrace((s) => {
        if (ref.current) ref.current.style.transform = fn.current(s);
      }),
    [],
  );
  return ref;
}
