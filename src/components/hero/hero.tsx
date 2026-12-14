"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { Fragment, useRef } from "react";
import { hero, person } from "@/content/profile";
import { ButtonLink } from "@/components/ui/button-link";
import { Magnetic } from "@/components/ui/magnetic";
import { useMotionEnv } from "@/components/motion/use-motion-env";
import { HeroGlow } from "./hero-glow";
import { SocialLinks } from "./social-links";
import { ScrollCue } from "./scroll-cue";

/** Entrance timeline (s): one quiet, quick sequence; settled by ~1.3s. */
const EASE = [0.22, 1, 0.36, 1] as const;
const T = {
  status: 0.05,
  name: 0.12,
  nameStep: 0.07,
  role: 0.32,
  subtitle: 0.4,
  ctas: 0.48,
  social: 0.55,
  card: 0.45,
};

/**
 * 00 · intro. All text is in the server HTML; Motion runs the load entrance on
 * hydration (no loader screen). With reduced motion everything appears at once.
 * On scroll the content drifts up and fades.
 */
export function Hero() {
  const { ready, reduce } = useMotionEnv();
  const words = person.nameLines;

  const at = (delay: number, duration = 0.7) => (reduce ? { duration: 0 } : { delay, duration, ease: EASE });
  /** Hidden until hydrated (same markup on server and client), then animate in. */
  const enter = <H extends object, V extends object>(hidden: H, visible: V) => ({
    initial: hidden,
    animate: ready ? visible : hidden,
  });
  const fadeUp = enter({ opacity: 0, y: 14 }, { opacity: 1, y: 0 });

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const outY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const outOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scrollOut = reduce ? undefined : { y: outY, opacity: outOpacity };

  return (
    <section
      ref={ref}
      id="top"
      tabIndex={-1}
      aria-labelledby="top-title"
      className="relative -mt-header flex min-h-svh flex-col overflow-clip px-5 pt-header sm:px-8"
    >
      <HeroGlow />

      <motion.div
        style={scrollOut}
        className="relative mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-center py-14 lg:py-12"
      >
        {/* Status + location */}
        <motion.div
          data-motion
          {...fadeUp}
          transition={at(T.status, 0.5)}
          className="mb-8 flex flex-wrap items-center gap-3 md:mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/[0.06] px-3.5 py-1.5 text-sm text-ink">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 animate-pulse-dot rounded-full bg-signal motion-reduce:animate-none"
            />
            {person.status.charAt(0).toUpperCase() + person.status.slice(1)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" className="size-4">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
              <circle cx="12" cy="10" r="2.3" />
            </svg>
            {person.city}, {person.country} · {person.timezone}
          </span>
        </motion.div>

        {/* Name: one line on every screen, sized in container units of the hero width. */}
        <div className="@container [--name-size:7.2cqw]">
          <h1
            id="top-title"
            aria-label={person.fullName}
            className="font-sans text-[clamp(1.25rem,var(--name-size),7rem)] leading-none font-semibold tracking-[-0.045em] whitespace-nowrap text-ink"
          >
            {words.map((word, i) => (
              <Fragment key={word}>
                <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                  <motion.span
                    data-motion
                    aria-hidden="true"
                    className="inline-block will-change-transform"
                    initial={{ y: "105%" }}
                    animate={ready ? { y: "0%" } : { y: "105%" }}
                    transition={reduce ? { duration: 0 } : { duration: 0.9, delay: T.name + i * T.nameStep, ease: EASE }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>
        </div>

        <motion.p
          data-motion
          {...fadeUp}
          transition={at(T.role)}
          className="mt-5 bg-gradient-to-r from-ink via-[#c7c9ff] to-glow-violet bg-clip-text text-[clamp(1.125rem,2.2vw,1.75rem)] font-medium tracking-[-0.02em] text-transparent"
        >
          {person.jobTitle}
        </motion.p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Left: intro, CTAs, profiles */}
          <div className="lg:col-span-7">
            <motion.p
              data-motion
              {...fadeUp}
              transition={at(T.subtitle)}
              className="max-w-[46ch] text-lg leading-relaxed text-ink/85 md:text-xl md:leading-relaxed"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div data-motion {...fadeUp} transition={at(T.ctas)} className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <ButtonLink href={hero.ctaWork.href}>
                  {hero.ctaWork.label} <span aria-hidden="true">↓</span>
                </ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href={hero.ctaResume.href}>
                  {hero.ctaResume.label} <span aria-hidden="true">↗</span>
                </ButtonLink>
              </Magnetic>
            </motion.div>

            <motion.div data-motion {...fadeUp} transition={at(T.social)} className="mt-5">
              <SocialLinks />
            </motion.div>
          </div>

          {/* Right: snapshot card */}
          <motion.aside
            data-motion
            {...enter({ opacity: 0, y: 24 }, { opacity: 1, y: 0 })}
            transition={at(T.card, 0.9)}
            aria-label={hero.snapshotLabel}
            className="relative overflow-hidden rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur-sm md:p-7 lg:col-span-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in srgb, var(--color-glow-violet) 16%, transparent), transparent)",
              }}
            />
            <p className="trace-label relative text-muted">{hero.snapshotLabel}</p>
            <dl className="relative mt-4 divide-y divide-line">
              {hero.snapshot.map((row) => (
                <div key={row.key} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 first:pt-0 last:pb-0">
                  <dt className="text-sm text-muted">{row.key}</dt>
                  <dd className="text-[0.9375rem] leading-snug text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

      </motion.div>

      <ScrollCue />
    </section>
  );
}
