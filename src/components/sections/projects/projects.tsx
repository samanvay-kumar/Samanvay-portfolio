import { projects } from "@/content/profile";
import { Copy } from "@/components/ui/copy";
import { MaskTitle } from "@/components/motion/mask";
import { CaseStudy } from "./case-study";

/** 03 · project portfolio: each project as an open, full case study. */
export function Projects() {
  return (
    <div className="space-y-24">
      {projects.map((p) => (
        <article key={p.id} aria-labelledby={`project-${p.id}`} className="border-t border-line pt-8">
          <header className="mb-12 grid grid-cols-[2rem_1fr] items-baseline gap-x-3 gap-y-3 md:mb-16 md:grid-cols-[2.5rem_1fr_auto] md:gap-x-5">
            <span className="trace-label text-muted">{p.index}</span>
            <h3
              id={`project-${p.id}`}
              className="font-sans text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink"
            >
              <MaskTitle heading={{ title: p.name }} />
            </h3>
            <p className="trace-label col-start-2 text-muted md:col-start-auto md:text-right">
              {p.rowStack.join(" · ")} · <Copy text={p.year} />
            </p>
          </header>
          <CaseStudy project={p} />
        </article>
      ))}
    </div>
  );
}
