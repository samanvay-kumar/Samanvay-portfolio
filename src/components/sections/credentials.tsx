import { credentials } from "@/content/profile";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Leader } from "@/components/ui/leader";
import { Placeholder } from "@/components/ui/placeholder";
import { TextLink } from "@/components/ui/text-link";

export function Credentials() {
  const f = credentials.featured;
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Featured certification */}
      <Reveal className="lg:col-span-5">
        <article className="rounded-lg border border-line bg-surface p-6 md:p-8">
          <div className="w-36 md:w-40">
            <Placeholder image={f.badge} className="rounded-md" />
          </div>
          <h3 className="mt-8 font-sans text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-ink">
            {f.name}
          </h3>
          <p className="trace-label mt-3 text-muted">
            {f.code} · {f.issuer}
          </p>
          <div className="mt-8">
            <TextLink href={f.href}>{f.verifyLabel}</TextLink>
          </div>
        </article>
      </Reveal>

      {/* Compact list */}
      <Stagger className="lg:col-span-7" stagger={0.05}>
        <ul className="border-b border-line">
          {credentials.list.map((c) => (
            <StaggerItem key={c.href} as="li" className="border-t border-line">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline gap-4 px-2 py-4 transition-colors duration-300 hover:bg-elevated"
                >
                  <span className="min-w-0 text-[0.9375rem] text-ink">{c.name}</span>
                  <Leader className="hidden sm:block" />
                  <span className="trace-label ml-auto shrink-0 text-muted group-hover:text-ink">
                    {c.issuer} · {credentials.verifyLabel} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
            </StaggerItem>
          ))}
        </ul>
      </Stagger>
    </div>
  );
}
