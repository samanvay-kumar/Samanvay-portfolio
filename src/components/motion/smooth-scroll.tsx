"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";

/**
 * Smooth, inertia-eased page scrolling (Lenis). It scrolls the window itself,
 * so Motion's useScroll and the trace store keep working unchanged.
 * Off for reduced motion: native scrolling is kept.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.1, // gentle easing; still responsive
      wheelMultiplier: 1,
      anchors: true, // in-page #links glide too
      autoRaf: true,
    });
    setLenis(lenis);
    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
