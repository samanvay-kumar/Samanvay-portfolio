"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { contact, person } from "@/content/profile";
import { Reveal } from "@/components/motion/reveal";
import { TextLink } from "@/components/ui/text-link";

/** 07 · run.complete: copy-to-clipboard email, links and the footer. */
export function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
    } catch {
      location.href = contact.mailFallback.href;
    }
  };

  return (
    <div>
      <Reveal>
        <button
          type="button"
          onClick={copy}
          aria-describedby="email-hint"
          className="group relative max-w-full text-left font-sans text-[clamp(1.5rem,5vw,3.75rem)] leading-none font-semibold tracking-[-0.04em] break-all text-ink sm:break-normal"
        >
          {person.email}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-2 h-px origin-left scale-x-0 bg-ink transition-transform duration-700 ease-out-expo group-hover:scale-x-100 group-focus-visible:scale-x-100"
          />
        </button>
        <p id="email-hint" className="trace-label mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted">
          <span>{contact.copyHint}</span>
          <TextLink href={contact.mailFallback.href} arrow className="trace-label">
            {contact.mailFallback.label}
          </TextLink>
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-16">
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {contact.links.map((l) => (
            <li key={l.label}>
              <TextLink href={l.href} arrow>
                {l.label}
              </TextLink>
            </li>
          ))}
        </ul>
      </Reveal>

      <footer className="mt-32 border-t border-line pt-8 md:mt-40">
        <p className="max-w-[36ch] font-sans text-[clamp(1.125rem,1.8vw,1.375rem)] leading-snug text-ink">
          {contact.motto}
        </p>
        <p className="trace-label mt-8 flex flex-wrap justify-between gap-x-6 gap-y-2 text-muted">
          <span>{contact.copyright}</span>
          <span>{contact.colophon}</span>
        </p>
      </footer>

      {/* Toast */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
        <AnimatePresence>
          {copied && (
            <motion.p
              key="toast"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.4 }}
              className="trace-label flex items-center gap-2 rounded-full border border-line bg-elevated px-4 py-2 text-ink shadow-xl shadow-black/50"
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-amber" />
              {contact.copiedToast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
