"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { person, resume } from "@/content/profile";
import { TextLink } from "@/components/ui/text-link";

const MQ = "(min-width: 64rem)";
/** Widest the sheet is shown in "fit width" mode, in CSS px. */
const READ_WIDTH = 1040;
const GAP = 24;

type Mode = "page" | "width";

/**
 * Shows the résumé sheet like a document viewer. From lg up the sheet (a fixed
 * A4-proportioned page) is scaled: "page" fits the whole page on screen,
 * "width" fits a comfortable reading width and scrolls. Below lg, and on
 * paper, the sheet is plain flow.
 */
export function ResumeViewer({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("page");
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const b = box.current;
    const el = inner.current;
    if (!b || !el) return;
    const mq = matchMedia(MQ);

    const fit = () => {
      if (!mq.matches) {
        delete b.dataset.fit;
        b.style.height = "";
        return;
      }
      b.dataset.fit = "";
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (mode === "page") {
        b.style.height = "";
        const s = Math.min(1, b.clientWidth / w, (b.clientHeight - GAP) / h);
        el.style.setProperty("--fit-s", String(s));
        el.style.setProperty("--fit-top", `${Math.max(0, (b.clientHeight - h * s) / 2)}px`);
      } else {
        const s = Math.min(1, Math.min(b.clientWidth, READ_WIDTH) / w);
        el.style.setProperty("--fit-s", String(s));
        el.style.setProperty("--fit-top", `${GAP / 2}px`);
        b.style.height = `${h * s + GAP * 2}px`;
      }
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b.parentElement ?? b);
    ro.observe(el);
    mq.addEventListener("change", fit);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", fit);
    };
  }, [mode]);

  const tab = (m: Mode, label: string) => (
    <button
      type="button"
      aria-pressed={mode === m}
      onClick={() => setMode(m)}
      className={`rounded-full px-3 py-1 transition-colors ${mode === m ? "bg-elevated text-ink" : "text-muted hover:text-ink"}`}
    >
      {label}
    </button>
  );

  return (
    <div
      className={`flex flex-col print:block print:h-auto ${
        mode === "page" ? "lg:h-[calc(100svh-var(--spacing-header))]" : ""
      }`}
    >
      <div className="trace-label flex shrink-0 items-center justify-between gap-4 px-5 pt-5 sm:px-8 print:hidden">
        <TextLink href="/" className="trace-label">
          {resume.ui.back}
        </TextLink>
        <div role="group" aria-label="Zoom" className="hidden items-center gap-1 rounded-full border border-line p-1 lg:flex">
          {tab("page", "Fit page")}
          {tab("width", "Fit width")}
        </div>
        <a href={person.resumePdf} download className="rounded-full bg-ink px-4 py-2 text-bg transition-opacity hover:opacity-85">
          {resume.ui.download} <span aria-hidden="true">↓</span>
        </a>
      </div>

      <div
        ref={box}
        className={`group relative min-h-0 data-fit:overflow-hidden print:overflow-visible ${mode === "page" ? "flex-1" : ""}`}
      >
        <div
          ref={inner}
          className={
            "[--fit-s:1] [--fit-top:0px] " +
            "group-data-fit:absolute group-data-fit:top-(--fit-top) group-data-fit:left-1/2 group-data-fit:origin-top " +
            "group-data-fit:[transform:translateX(-50%)_scale(var(--fit-s))] " +
            "print:static! print:transform-none!"
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
}
