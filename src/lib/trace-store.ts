/**
 * One scroll listener for the whole page. It computes which span is active and
 * how far the trace has progressed, then notifies subscribers.
 *
 * - `active` changes rarely, so React components read it via useActiveSpan().
 * - `progress` values change every frame, so visual fills subscribe directly
 *   and write `transform` themselves, without re-rendering.
 */

export type TraceState = {
  /** Index into `spans` of the section under the reading anchor. */
  active: number;
  /** 0–1, fill for the rail: reaches dot i exactly when section i becomes active. */
  rail: number;
  /** 0–1, plain document scroll progress (mobile top bar). */
  page: number;
};

type Listener = (state: TraceState) => void;

let state: TraceState = { active: 0, rail: 0, page: 0 };
const listeners = new Set<Listener>();

export function getTraceState() {
  return state;
}

export function subscribeTrace(listener: Listener) {
  listeners.add(listener);
  listener(state);
  return () => {
    listeners.delete(listener);
  };
}

function emit(next: TraceState) {
  if (next.active === state.active && next.rail === state.rail && next.page === state.page) return;
  state = next;
  listeners.forEach((l) => l(state));
}

/**
 * Starts measuring. Returns a cleanup function.
 * `ids` are the section element ids, in document order.
 */
export function startTrace(ids: string[]) {
  let tops: number[] = [];
  let maxScroll = 1;
  let frame = 0;

  const measure = () => {
    const y = window.scrollY;
    tops = ids.map((id) => {
      const el = document.getElementById(id);
      return el ? el.getBoundingClientRect().top + y : 0;
    });
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };

  const update = () => {
    frame = 0;
    const y = window.scrollY;
    const page = Math.min(1, Math.max(0, y / maxScroll));
    // The reading anchor slides from the top of the viewport (at page top) to
    // the bottom (at page end), so the first and last spans are always reachable,
    // even when the last section is shorter than the viewport.
    const anchor = y + window.innerHeight * page;

    let active = 0;
    for (let i = 0; i < tops.length; i++) if (tops[i] <= anchor + 1) active = i;

    const n = tops.length;
    let rail = 1;
    if (active < n - 1) {
      const span = tops[active + 1] - tops[active];
      const frac = span > 0 ? Math.min(1, Math.max(0, (anchor - tops[active]) / span)) : 0;
      rail = (active + frac) / (n - 1);
    }

    emit({ active, rail, page });
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const remeasure = () => {
    measure();
    schedule();
  };

  measure();
  update();

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", remeasure);
  // Sections change height as content loads or panels expand.
  const ro = new ResizeObserver(remeasure);
  ro.observe(document.body);

  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", remeasure);
    ro.disconnect();
    if (frame) cancelAnimationFrame(frame);
  };
}
