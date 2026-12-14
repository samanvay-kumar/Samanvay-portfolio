import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Outlined pill. On hover/focus an ink fill sweeps in from the left and the
 * label flips to the background color.
 */
export function ButtonLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "group relative inline-flex h-12 items-center overflow-hidden rounded-full border border-line px-6 text-sm text-ink transition-colors duration-500 ease-out-expo hover:border-ink hover:text-bg focus-visible:text-bg";
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );
  return href.startsWith("#") ? (
    <a href={href} className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}
