"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";
import { chrome, spans } from "@/content/profile";
import { scrollToSection } from "@/lib/scroll";
import { useActiveSpan } from "./trace/use-trace";
import { CurrentSpan } from "./trace/mobile-progress";

/**
 * Top navbar: section links with a sliding active pill; a sheet on small screens.
 * On the home page it stays out of the way on the first screen and slides in
 * once the reader scrolls past most of the hero.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const active = useActiveSpan();
  const activeId = home ? spans[active]?.id : undefined;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > window.innerHeight * 0.6));
  const shown = !home || scrolled || open;

  // Close the sheet on Escape (links close it on click).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false);
    if (!home || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    scrollToSection(id);
  };

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <motion.header
      initial={false}
      animate={{ y: shown ? "0%" : "-110%", opacity: shown ? 1 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      inert={!shown}
      className="fixed inset-x-0 top-0 z-50 h-header border-b border-line/80 bg-bg/75 backdrop-blur-md print:hidden"
    >
      <div className="flex h-full items-center justify-between gap-4 px-5 sm:px-8 lg:justify-center">
        {/* Desktop links */}
        <nav aria-label={chrome.navAriaLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-surface/60 p-1">
            {chrome.nav.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-glow-indigo/40 bg-glow-indigo/15"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <a
                    href={href(item.id)}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block rounded-full px-3.5 py-1.5 text-[0.8125rem] transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-w-0 flex-1 lg:hidden">
          <CurrentSpan />
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? chrome.menuClose : chrome.menuOpen}
            onClick={() => setOpen((o) => !o)}
            className="grid size-9 place-items-center rounded-full border border-line bg-surface/60 text-ink lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Small screens: dropdown sheet */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="nav-sheet"
            aria-label={chrome.navAriaLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-3 top-[calc(100%+0.5rem)] rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/60 lg:hidden"
          >
            <ul>
              {chrome.nav.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id}>
                    <a
                      href={href(item.id)}
                      onClick={(e) => go(e, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base ${
                        isActive ? "bg-glow-indigo/15 text-ink" : "text-muted hover:bg-elevated hover:text-ink"
                      }`}
                    >
                      {item.label}
                      <span className="trace-label text-muted tabular-nums">
                        {spans.find((s) => s.id === item.id)?.index}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
