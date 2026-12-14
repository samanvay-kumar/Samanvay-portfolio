import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Ink link with a faint resting hairline; a solid underline grows over it from
 * the left on hover/focus. Internal → next/link, http(s) → new tab with ↗.
 */
export function TextLink({
  href,
  children,
  className = "",
  arrow,
  download,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** Force or suppress the ↗ glyph. Defaults to on for external links. */
  arrow?: boolean;
  download?: boolean;
}) {
  const external = /^https?:\/\//.test(href);
  const showArrow = arrow ?? external;
  const cls =
    "relative inline-flex items-baseline gap-1 text-ink " +
    "before:absolute before:inset-x-0 before:-bottom-[0.2em] before:h-px before:bg-current before:opacity-30 " +
    "after:absolute after:inset-x-0 after:-bottom-[0.2em] after:h-px after:origin-left after:scale-x-0 after:bg-current " +
    "after:transition-transform after:duration-500 after:ease-out-expo hover:after:scale-x-100 focus-visible:after:scale-x-100 " +
    "print:before:hidden print:after:hidden print:text-black " +
    className;

  const content = (
    <>
      {children}
      {showArrow && <span aria-hidden="true">↗</span>}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:") || download) {
    return (
      <a href={href} className={cls} download={download || undefined}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
