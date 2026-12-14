import type { YearMonth } from "@/content/profile";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Month index since year 0, e.g. "2025-06" → 2025*12 + 5. */
export function toIndex(ym: YearMonth) {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

export function fromIndex(i: number): YearMonth {
  return `${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}` as YearMonth;
}

/** "2025-06" → "Jun 2025"; short → "Jun 25". */
export function fmt(ym: YearMonth, short = false) {
  const i = toIndex(ym);
  const year = Math.floor(i / 12);
  return `${MONTHS[i % 12]} ${short ? String(year).slice(2) : year}`;
}

/**
 * The current month. The page is statically rendered, so this is the build
 * month; each redeploy moves "now" forward.
 */
export function nowYM(): YearMonth {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` as YearMonth;
}

/** Whole months between two dates, counting both ends (Jun→Jun = 1). */
export function monthsSpan(start: YearMonth, end: YearMonth) {
  return toIndex(end) - toIndex(start) + 1;
}
