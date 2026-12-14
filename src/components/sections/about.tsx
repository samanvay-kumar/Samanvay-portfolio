"use client";

import { about } from "@/content/profile";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

const card = "relative overflow-hidden rounded-2xl border border-line bg-surface/60 p-6 md:p-7";

/** 01 · about: story and focus areas on the left; facts and education on the right. */
export function About() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <Reveal>
          <p className="text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.5] tracking-[-0.015em] text-ink">
            {about.paragraph}
          </p>
        </Reveal>

        <h3 className="mt-14 mb-5 text-lg font-semibold tracking-[-0.01em] text-ink">{about.focusLabel}</h3>
        <Stagger className="grid gap-4 sm:grid-cols-3">
          {about.focus.map((f, i) => (
            <StaggerItem key={f.title} className={`${card} group h-full transition-colors duration-500 hover:border-glow-indigo/40`}>
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-lg border border-glow-indigo/35 bg-glow-indigo/12 font-mono text-xs text-ink"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-5 text-lg leading-snug font-semibold tracking-[-0.01em] text-ink">{f.title}</h4>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{f.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <aside className="space-y-4 lg:col-span-5">
        <Reveal className={card}>
          <h3 className="trace-label text-muted">{about.factsLabel}</h3>
          <dl className="mt-4 divide-y divide-line">
            {about.meta.map((row) => (
              <div key={row.key} className="grid grid-cols-[7rem_1fr] gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-sm text-muted">{row.key}</dt>
                <dd className="text-[0.9375rem] text-ink">{row.value.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.08} className={card}>
          <h3 className="trace-label text-muted">{about.educationLabel}</h3>
          <ul className="mt-4 space-y-5">
            {about.education.map((e) => (
              <li key={e.degree} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-elevated text-muted"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-[18px]">
                    <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
                    <path d="M6.5 11.2V16c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-4.8M21.5 9v5" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-[0.9375rem] leading-snug font-medium text-ink">{e.degree}</p>
                  <p className="mt-1 text-sm text-muted">{e.school}</p>
                  <p className="trace-label mt-1.5 text-muted">{e.years}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </aside>
    </div>
  );
}
