"use client";

import { skills, type SkillGroup } from "@/content/profile";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

/** 24×24 stroke icons, one per domain. */
const ICON: Record<SkillGroup["icon"], React.ReactNode> = {
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  server: (
    <>
      <rect x="3.5" y="4" width="17" height="6.5" rx="1.5" />
      <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5" />
      <path d="M7.5 7.25h.01M7.5 16.75h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
      <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" />
    </>
  ),
  cloud: <path d="M7 18.5h10.5a4 4 0 0 0 .4-7.98A6 6 0 0 0 6.3 9.6 4.5 4.5 0 0 0 7 18.5Z" />,
  flow: (
    <>
      <circle cx="6" cy="5" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.5 5H14a3.5 3.5 0 0 1 0 7h-4a3.5 3.5 0 0 0 0 7h5.5" />
    </>
  ),
  wrench: <path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L20 11l-9 9a2.1 2.1 0 0 1-3-3l9-9 .6-.6a4 4 0 0 0-3.1-1.4Z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5S9.7 5.9 12 3.5Z" />
    </>
  ),
};

function Icon({ name }: { name: SkillGroup["icon"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      {ICON[name]}
    </svg>
  );
}

/** One icon tile; `strong` is the tinted variant used in the featured panel. */
function IconTile({ name, strong }: { name: SkillGroup["icon"]; strong?: boolean }) {
  return (
    <span
      className={`grid size-11 shrink-0 place-items-center rounded-xl border transition-colors duration-500 ${
        strong
          ? "border-glow-indigo/40 bg-gradient-to-br from-glow-indigo/25 to-glow-violet/15 text-ink"
          : "border-line bg-elevated text-muted group-hover:border-glow-indigo/40 group-hover:text-ink"
      }`}
    >
      <Icon name={name} />
    </span>
  );
}

const Count = ({ n }: { n: number }) => (
  <span className="trace-label text-muted tabular-nums" aria-label={`${n} skills`}>
    {String(n).padStart(2, "0")}
  </span>
);

/** Half of the featured panel: larger chips, tinted icon. */
function FeaturedGroup({ group }: { group: SkillGroup }) {
  return (
    <div className="p-6 md:p-8">
      <div className="flex items-start gap-4">
        <IconTile name={group.icon} strong />
        <div className="min-w-0">
          <h3 className="flex items-baseline gap-3 text-xl leading-snug font-semibold tracking-[-0.015em] text-ink md:text-2xl">
            {group.label}
            <Count n={group.items.length} />
          </h3>
          <p className="mt-1 text-sm text-muted">{group.blurb}</p>
        </div>
      </div>
      <ul className="mt-7 flex flex-wrap gap-2.5">
        {group.items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-glow-indigo/30 bg-glow-indigo/10 px-3.5 py-2 text-[0.9375rem] text-ink transition-colors duration-300 hover:border-glow-indigo/60 hover:bg-glow-indigo/20"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A regular skill card: lifts and picks up an indigo edge on hover. */
function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/60 p-6 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-glow-indigo/40 md:p-7">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: "radial-gradient(closest-side, color-mix(in srgb, var(--color-glow-indigo) 16%, transparent), transparent)",
        }}
      />
      <div className="relative flex items-center justify-between">
        <IconTile name={group.icon} />
        <Count n={group.items.length} />
      </div>
      <h3 className="relative mt-5 text-lg leading-snug font-semibold tracking-[-0.01em] text-ink">{group.label}</h3>
      <p className="relative mt-1 text-sm text-muted">{group.blurb}</p>
      <ul className="relative mt-5 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li key={item} className="rounded-lg border border-line bg-elevated/70 px-3 py-1.5 text-sm text-ink/90">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 03 · skills: a featured "core expertise" panel, then a grid of the remaining groups. */
export function Skills() {
  const featured = skills.groups.slice(0, skills.featuredCount);
  const rest = skills.groups.slice(skills.featuredCount);
  return (
    <div className="space-y-4">
      <Reveal amount={0.1}>
        {/* Gradient hairline border */}
        <div className="rounded-3xl bg-gradient-to-br from-glow-indigo/60 via-line to-glow-violet/50 p-px">
          <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-surface">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-40 left-1/3 size-[36rem] rounded-full"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in srgb, var(--color-glow-indigo) 12%, transparent), transparent)",
              }}
            />
            <p className="trace-label relative px-6 pt-6 text-muted md:px-8 md:pt-7">{skills.featuredLabel}</p>
            <div className="relative grid divide-y divide-line lg:grid-cols-[1.4fr_1fr] lg:divide-x lg:divide-y-0">
              {featured.map((g) => (
                <FeaturedGroup key={g.key} group={g} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <Stagger stagger={0.07} amount={0.05} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((g) => (
          <StaggerItem key={g.key} className="h-full">
            <SkillCard group={g} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
