import type { ReactNode } from "react";
import { projectsSection as ps, type Project } from "@/content/profile";
import { Reveal } from "@/components/motion/reveal";
import { ScrollFloat } from "@/components/motion/scroll-float";
import { Glow } from "@/components/ui/aurora";
import { showHref } from "@/components/ui/copy";
import { TextLink } from "@/components/ui/text-link";
import { SlackMock } from "./slack-mock";

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="trace-label mb-3 text-muted">{label}</h4>
      {children}
    </div>
  );
}

/** The body of a project case study: text on the left, media on the right. */
export function CaseStudy({ project: p }: { project: Project }) {
  const links = p.links.filter((l) => showHref(l.href));

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Text */}
      <Reveal amount={0.1} className="space-y-8 lg:col-span-5">
        <Block label={ps.labels.whatItIs}>
          <p className="text-[1.0625rem] leading-relaxed text-ink">
            {p.whatItIs}
          </p>
        </Block>

        {p.whatIBuilt.length > 0 && (
          <Block label={ps.labels.whatIBuilt}>
            <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed text-ink">
              {p.whatIBuilt.map((b) => (
                <li key={b} className="relative pl-5">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 text-muted"
                  >
                    –
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block label={ps.labels.stack}>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li
                key={s}
                className="trace-label rounded-full border border-line bg-surface/60 px-2.5 py-1 text-ink"
              >
                {s}
              </li>
            ))}
          </ul>
        </Block>

        {links.length > 0 && (
          <Block label={ps.labels.links}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <TextLink href={l.href}>{l.label}</TextLink>
                </li>
              ))}
            </ul>
          </Block>
        )}
      </Reveal>

      {/* Media */}
      <Reveal
        amount={0.05}
        delay={0.08}
        className="relative min-w-0 space-y-8 lg:col-span-7"
      >
        {p.featured && (
          <div className="relative">
            {/* Aurora behind the signature mock */}
            <Glow
              className="-top-24 -right-16 size-[34rem]"
              tone="indigo"
              opacity={0.22}
            />
            <Glow
              className="-bottom-24 -left-20 size-[28rem]"
              tone="violet"
              opacity={0.16}
            />
            <ScrollFloat distance={36} className="relative">
              <Block label={ps.labels.delivery}>
                <SlackMock />
              </Block>
            </ScrollFloat>
          </div>
        )}
      </Reveal>
    </div>
  );
}
