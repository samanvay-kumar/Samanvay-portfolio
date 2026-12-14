import type { ElementType, ReactNode } from "react";
import { isTodo } from "@/content/profile";

const DEV = process.env.NODE_ENV !== "production";

/** In production a TODO string becomes `fallback`; in dev it shows as-is. */
export function todoText(value: string, fallback = "—") {
  return isTodo(value) && !DEV ? fallback : value;
}

/** True when a link should render: TODO links are dropped in production. */
export function showHref(href: string) {
  return DEV || !isTodo(href);
}

/**
 * Renders a string from profile.ts. Unconfirmed ("TODO…") copy gets a dashed
 * amber outline in development so it can't slip into production unnoticed.
 */
export function Copy({
  text,
  as: Tag = "span",
  className = "",
  children,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  children?: ReactNode;
}) {
  const todo = DEV && isTodo(text);
  return (
    <Tag className={`${className} ${todo ? "outline-1 outline-offset-2 outline-amber/70 outline-dashed" : ""}`}>
      {children ?? todoText(text)}
    </Tag>
  );
}
