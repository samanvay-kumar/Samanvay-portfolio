import type { Metadata } from "next";
import type { ReactNode } from "react";
import { resume } from "@/content/profile";
import { TextLink } from "@/components/ui/text-link";
import { ResumeViewer } from "@/components/resume/resume-viewer";

export const metadata: Metadata = {
  title: resume.meta.title,
  description: resume.meta.description,
};

/*
 * One layout, three places:
 * - small screens: plain readable flow;
 * - `sheet:` (lg screens and print): a vertical A4 page with a side label column.
 *   On screen the page is drawn at 1337×1891 px, which is A4 at print scale
 *   (root 9.5px on paper vs 16px on screen), so screen and PDF match exactly.
 */

const label = "trace-label sheet:text-[0.85rem]";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-4 sheet:grid sheet:grid-cols-[7.5rem_1fr] sheet:gap-4 sheet:pt-[0.6rem] print:break-inside-avoid">
      <h2 className={`${label} mb-2 text-muted uppercase sheet:mb-0 sheet:pt-1`}>{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1.5 space-y-1 text-[0.8125rem] leading-[1.55] text-ink/90 sheet:mt-[0.35rem] sheet:space-y-[0.2rem] sheet:text-[0.9375rem] sheet:leading-[1.4]">
      {items.map((b) => (
        <li key={b} className="relative pl-4 sheet:pl-5">
          <span aria-hidden="true" className="absolute left-0 text-muted">
            –
          </span>
          {b}
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  return (
    <ResumeViewer>
      <article
        className={
          "mx-3 mt-4 mb-16 rounded-xl border border-line bg-surface/80 px-4 py-6 shadow-xl shadow-black/40 sm:mx-6 sm:px-7 sm:py-8 " +
          // Sheet on screen: an A4 page card.
          "lg:min-h-[1891px] lg:w-[1337px] lg:rounded-sm lg:border lg:border-line lg:bg-surface lg:px-[83px] lg:py-[70px] lg:shadow-2xl lg:shadow-black/60 " +
          // Paper: plain dark-on-white, A4 margins as padding.
          "lg:mx-0 lg:mt-0 lg:mb-0 print:m-0 print:min-h-0 print:w-auto print:rounded-none print:border-0 print:bg-transparent print:px-[13mm] print:py-[11mm] print:shadow-none " +
          "print:[--color-ink:#111111] print:[--color-muted:#555555] print:[--color-line:#d9d9d9]"
        }
      >
        <header className="mb-5 sheet:mb-[1.1rem]">
          <h1 className="font-sans text-[clamp(1.5rem,6vw,2.25rem)] leading-[1.1] font-semibold tracking-[-0.03em] sheet:text-[3rem]">
            {resume.name}
          </h1>
          <ul className={`${label} mt-3 flex flex-col gap-1 text-muted sm:flex-row sm:flex-wrap sm:gap-x-3 sheet:mt-6 sheet:flex-row sheet:flex-wrap sheet:gap-x-3`}>
            {resume.contacts.map((c, i) => (
              <li key={c.label} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden sm:inline sheet:inline">
                    ·
                  </span>
                )}
                {c.href ? (
                  <TextLink href={c.href} arrow={false} className={label}>
                    {c.label}
                  </TextLink>
                ) : (
                  <span>{c.label}</span>
                )}
              </li>
            ))}
          </ul>
        </header>

        <div className="space-y-5 sheet:space-y-[0.9rem]">
          <Block title={resume.sections.summary}>
            <p className="text-[0.875rem] leading-[1.6] sheet:text-[1.0625rem] sheet:leading-[1.4]">{resume.summary}</p>
          </Block>

          <Block title={resume.sections.experience}>
            <div className="space-y-4 sheet:space-y-[0.9rem]">
              {resume.experience.map((job) => (
                <div key={job.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5">
                    <h3 className="text-[0.9375rem] font-medium sheet:text-lg sheet:font-normal">
                      {job.title} <span className="text-muted">— {job.org}</span>
                    </h3>
                    <p className={`${label} text-muted`}>{job.dates}</p>
                  </div>
                  <Bullets items={job.bullets} />
                </div>
              ))}
            </div>
          </Block>

          <Block title={resume.sections.projects}>
            <div className="space-y-4 sheet:space-y-[0.9rem]">
              {resume.projects.map((p) => (
                <div key={p.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5">
                    <h3 className="text-[0.9375rem] font-medium sheet:text-lg sheet:font-normal">{p.name}</h3>
                    <TextLink href={p.link.href} className={label}>
                      {p.link.label}
                    </TextLink>
                  </div>
                  <p className={`${label} mt-1 text-muted`}>{p.stack}</p>
                  <Bullets items={p.bullets} />
                </div>
              ))}
            </div>
          </Block>

          <Block title={resume.sections.certifications}>
            <ul className="space-y-1 text-[0.8125rem] sheet:space-y-[0.1rem] sheet:text-[0.9375rem]">
              {resume.certifications.map((c) => (
                <li key={c.label}>
                  <TextLink href={c.href} arrow={false}>
                    {c.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </Block>

          <Block title={resume.sections.education}>
            <div className="space-y-3 sheet:space-y-[0.2rem]">
              {resume.education.map((e) => (
                <div key={e.degree} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5">
                  <div>
                    <h3 className="text-[0.9375rem] font-medium sheet:text-lg sheet:font-normal">{e.degree}</h3>
                    <p className="mt-0.5 text-[0.8125rem] text-muted sheet:mt-1 sheet:text-[0.9375rem]">{e.school}</p>
                  </div>
                  <p className={`${label} text-muted`}>{e.dates}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block title={resume.sections.skills}>
            <dl className="space-y-2 text-[0.8125rem] leading-[1.55] sheet:space-y-[0.2rem] sheet:text-[0.9375rem] sheet:leading-[1.4]">
              {resume.skills.map((s) => (
                <div key={s.label} className="grid gap-0.5 sm:grid-cols-[10rem_1fr] sm:gap-4 sheet:grid-cols-[12rem_1fr] sheet:gap-6">
                  <dt className="text-muted max-sm:text-[0.75rem] max-sm:uppercase max-sm:tracking-wide">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </Block>
        </div>
      </article>
    </ResumeViewer>
  );
}
