"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * Hydration-safe motion environment.
 *
 * Motion's useReducedMotion() differs between server (null) and the first
 * client render (true/false), which breaks hydration if markup depends on it.
 * This returns `ready: false` on the server and during hydration, then the
 * real preference right after. Start entrance animations only when `ready`.
 */
export function useMotionEnv() {
  const reduce = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => null);
  return { ready: reduce !== null, reduce: reduce === true };
}
