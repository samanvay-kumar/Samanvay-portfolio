"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { community, experience, type Link as LinkT } from "@/content/profile";
import { showHref } from "@/components/ui/copy";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ScrollFloat } from "@/components/motion/scroll-float";
import { useMotionEnv } from "@/components/motion/use-motion-env";
import { Leader } from "@/components/ui/leader";
import { Placeholder } from "@/components/ui/placeholder";
import { fmt } from "@/lib/time";

/** Huge numeral that counts up once in view. Final value is in the HTML for no-JS / SR. */
function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const { ready, reduce } = useMotionEnv();
  const n = useMotionValue<number>(value);
  const text = useTransform(n, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!ready || reduce) return;
    n.set(0);
  }, [ready, reduce, n]);

  useEffect(() => {
    if (!ready || reduce || !inView) return;
    const c = animate(n, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [ready, reduce, inView, n, value]);

  return (
    <p
      ref={ref}
      className="font-sans text-[clamp(4.5rem,12vw,10rem)] leading-[0.9] font-semibold tracking-[-0.05em] text-ink"
    >
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        <motion.span>{text}</motion.span>
        {suffix}
      </span>
    </p>
  );
}

/** Photo strip that drifts sideways as the page scrolls. */
function DriftStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const { reduce } = useMotionEnv();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-14%"]);
  return (
    <div ref={ref} className="-mx-5 overflow-hidden sm:-mx-8">
      <motion.ul
        style={{ x: reduce ? 0 : x }}
        className="flex w-max gap-4 px-5 sm:px-8"
      >
        {community.teachAi.photos.map((photo) => (
          <li key={photo.src} className="w-[68vw] sm:w-[22rem]">
            <Placeholder image={photo} />
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

const SubHead = ({ children, link }: { children: React.ReactNode; link?: LinkT }) => (
  <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-line pb-5">
    <h3 className="text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-semibold tracking-[-0.025em] text-ink">
      {children}
    </h3>
    <span className="hidden flex-1 sm:block" />
    {link && showHref(link.href) && (
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-elevated/70 px-4 py-2 text-sm text-ink transition-colors duration-300 hover:border-glow-indigo/50 hover:bg-glow-indigo/10"
      >
        {link.label} <span aria-hidden="true">↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )}
  </div>
);

export function Community() {
  const club = experience.roles.find((r) => r.id === community.club.roleId);
  const h = community.hackathon;

  return (
    <div className="space-y-24 md:space-y-32">
      {/* Teach AI for Impact */}
      <div>
        <SubHead link={community.teachAi.link}>{community.labels.teach}</SubHead>
        <p className="mb-8 max-w-[40ch] font-sans text-[clamp(1.25rem,2vw,1.625rem)] leading-snug tracking-[-0.015em] text-ink">
          {community.teachAi.description}
        </p>
        <DriftStrip />
      </div>

      {/* Pixel to Product */}
      <div>
        <SubHead link={h.link}>{h.name}</SubHead>
        <CountUp value={h.value} suffix={h.suffix} />
        <p className="trace-label mt-4 text-muted">{h.label}</p>
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-3">
          {h.photos.map((photo, i) => (
            <StaggerItem key={photo.src}>
              {/* Each photo floats at its own speed */}
              <ScrollFloat distance={[16, 44, 28][i % 3]}>
                <Placeholder image={photo} />
              </ScrollFloat>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* NIAT Gen AI Club */}
      {club && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SubHead>{community.labels.club}</SubHead>
            <p className="text-lg text-ink">{club.title}</p>
            <p className="mt-2 inline-flex rounded-full border border-line px-3 py-1 text-sm text-muted">{club.kind}</p>
            <p className="trace-label mt-1 text-muted">
              {fmt(club.start)} –{" "}
              {club.end ? fmt(club.end) : experience.presentLabel}
            </p>
          </div>
          <Reveal className="lg:col-span-8">
            <ul className="space-y-4 text-[1.0625rem] leading-relaxed text-ink">
              {club.bullets.map((b) => (
                <li key={b} className="relative border-t border-line pt-4 pl-6">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 text-muted"
                  >
                    –
                  </span>
                  {b.replaceAll("**", "")}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      )}

      {/* Awards */}
      <div>
        <SubHead>{community.labels.awards}</SubHead>
        <ul>
          {community.awards.map((a) => (
            <li
              key={a.name}
              className="flex items-baseline gap-4 border-t border-line py-4 last:border-b"
            >
              <span className="text-ink">{a.name}</span>
              <Leader />
              <span className="trace-label text-muted">{a.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
