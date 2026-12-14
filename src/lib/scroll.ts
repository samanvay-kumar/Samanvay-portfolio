import type Lenis from "lenis";

/** In-page navigation used by the rail and header. Glides via Lenis when it's running. */

let lenis: Lenis | null = null;
export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const top = id === "top" ? 0 : el.getBoundingClientRect().top + window.scrollY;
  if (lenis) lenis.scrollTo(top, { duration: 1.1 });
  else window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });

  history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
  // Move focus for keyboard and screen-reader users without a second scroll.
  el.focus({ preventScroll: true });
}
