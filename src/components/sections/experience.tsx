"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { Fragment, useRef } from "react";
import { experience, type Role, type YearMonth } from "@/content/profile";
import { fmt, toIndex } from "@/lib/time";
import { Reveal } from "@/components/motion/reveal";
import { useMotionEnv } from "@/components/motion/use-motion-env";
import { TextLink } from "@/components/ui/text-link";
import { showHref } from "@/components/ui/copy";

const L = experience.labels;

const dates = (r: Role) => `${fmt(r.start)} – ${r.end ? fmt(r.end) : experience.presentLabel}`;

/** "1 yr 2 mos" from whole months elapsed. */
function duration(r: Role, now: YearMonth) {
  const m = Math.max(1, toIndex(r.end ?? now) - toIndex(r.start));
  const y = Math.floor(m / 12);
  const mo = m % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (mo) parts.push(`${mo} mo${mo > 1 ? "s" : ""}`);
  return parts.join(" ");
}

/** Renders **phrase** as emphasised ink; the rest stays a step quieter. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-medium text-ink">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Website globe or LinkedIn mark, 15px. */
function LinkIcon({ href }: { href: string }) {
  if (/linkedin/i.test(href))
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[15px]">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" className="size-[15px]">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

function RoleCard({ role, now }: { role: Role; now: YearMonth }) {
  const live = role.end === null;
  const links = (role.links ?? []).filter((l) => showHref(l.href));

  return (
    <article className="relative overflow-hidden rounded-2xl border border-line bg-surface/70 p-6 transition-colors duration-500 hover:border-glow-indigo/35 md:p-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in srgb, var(--color-glow-indigo) 12%, transparent), transparent)",
        }}
      />

      {/* Header */}
      <header className="relative flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-[1.375rem] leading-tight tracking-[-0.01em] text-ink md:text-2xl">{role.title}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9375rem] text-muted">
            <span>
              <span className="text-ink">{role.org}</span>
              {role.location ? ` · ${role.location}` : ""}
            </span>
            {role.company && (
              <ul className="flex items-center gap-1.5">
                {role.company.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${role.org} ${/linkedin/i.test(l.href) ? "on LinkedIn" : "website"} (opens in a new tab)`}
                      title={l.label}
                      className="grid size-8 place-items-center rounded-full border border-line bg-elevated/70 text-muted transition-colors duration-300 hover:border-glow-indigo/50 hover:text-ink"
                    >
                      <LinkIcon href={l.href} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Dates repeat here for mobile, where the side column stacks above */}
          <p className="trace-label mt-2 text-muted md:hidden">
            {dates(role)} · {duration(role, now)}
          </p>
        </div>
        <span
          className={`trace-label hidden shrink-0 items-center gap-2 rounded-full border px-3 py-1 sm:inline-flex ${
            live ? "border-signal/30 text-signal" : "border-line text-muted"
          }`}
        >
          {live && <span aria-hidden="true" className="size-1.5 animate-pulse-dot rounded-full bg-signal motion-reduce:animate-none" />}
          {role.kind}
        </span>
      </header>

      {/* What I did */}
      <p className="trace-label relative mt-7 text-muted">{L.did}</p>
      <ul className="relative mt-3 space-y-3 text-base leading-relaxed text-ink/75">
        {role.bullets.map((b) => (
          <li key={b} className="relative pl-6">
            <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-1.5 rounded-full bg-glow-indigo" />
            <Rich text={b} />
          </li>
        ))}
      </ul>

      {/* Skills used + links */}
      <div className="relative mt-7 flex flex-wrap items-center gap-2">
        <span className="sr-only">{L.used}:</span>
        {role.tags.map((t) => (
          <span key={t} className="rounded-full border border-line bg-elevated/80 px-3 py-1 text-sm text-ink/90">
            {t}
          </span>
        ))}
      </div>
      {links.length > 0 && (
        <ul className="relative mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5">
          {links.map((l) => (
            <li key={l.label}>
              <TextLink href={l.href} className="text-sm">
                {l.label}
              </TextLink>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/** 02 · experience: a vertical timeline; each role is a card meant to be read. */
export function Experience({ now }: { now: YearMonth }) {
  const ref = useRef<HTMLOListElement>(null);
  const { reduce } = useMotionEnv();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative space-y-10 md:space-y-14">
      {/* Spine: a faint track, with a fill that follows the reader */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line md:left-[calc(12rem+2.5rem+5px)]" />
      <motion.span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gradient-to-b from-glow-indigo via-glow-violet to-signal md:left-[calc(12rem+2.5rem+5px)]"
        style={{ scaleY: reduce ? 1 : progress }}
      />

      {experience.roles.map((role) => {
        const live = role.end === null;
        return (
          <li key={role.id} className="relative grid gap-4 pl-8 md:grid-cols-[12rem_1fr] md:gap-10 md:pl-0">
            {/* Node */}
            <span
              aria-hidden="true"
              className="absolute top-2 left-0 grid size-[11px] place-items-center md:left-[calc(12rem+2.5rem)]"
            >
              {live && <span className="absolute size-[11px] animate-ping rounded-full bg-signal/40 motion-reduce:hidden" />}
              <span className={`size-[11px] rounded-full border-2 border-bg ${live ? "bg-signal" : "bg-glow-indigo"}`} />
            </span>

            {/* Side column: when, how long, where */}
            <div className="hidden md:block md:pt-0.5 md:text-right">
              <div className="md:sticky md:top-28">
                <p className="text-[0.9375rem] text-ink">{dates(role)}</p>
                <p className="trace-label mt-1.5 text-muted">{duration(role, now)}</p>
                {role.location && <p className="trace-label mt-1 text-muted">{role.location}</p>}
              </div>
            </div>

            <Reveal amount={0.1} className="md:pl-8">
              <RoleCard role={role} now={now} />
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
