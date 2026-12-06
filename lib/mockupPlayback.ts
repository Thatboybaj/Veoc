/** Media queries the mockup videos react to. Browser only. */
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)");
export const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** False when the visitor asks for less motion or less data. They can still press play. */
export function autoplayAllowed() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return (
    !reducedMotion().matches &&
    !connection?.saveData &&
    !window.matchMedia("(prefers-reduced-data: reduce)").matches
  );
}

export type TouchPreview = { play: () => void; stop: () => void };
type Entry = TouchPreview & { ratio: number; done: boolean };

/** Share of a preview that must be on screen before it plays. */
const IN_VIEW = 0.6;
/** Wait for the scroll to settle, so flicking past a tile does not download its video. */
const SETTLE_MS = 250;

const entries = new Map<Element, Entry>();
let observer: IntersectionObserver | undefined;
let current: Element | undefined;
let settle: number | undefined;

function stopCurrent() {
  if (current) entries.get(current)?.stop();
  current = undefined;
}

/** Plays the preview nearest the middle of the screen, once. The others stay on their still. */
function pick() {
  const middle = window.innerHeight / 2;
  const distance = (el: Element) => {
    const box = el.getBoundingClientRect();
    return Math.abs(box.top + box.height / 2 - middle);
  };
  const [best] = [...entries.keys()]
    .filter((el) => entries.get(el)!.ratio >= IN_VIEW)
    .sort((a, b) => distance(a) - distance(b));
  if (!best || best === current) return;
  stopCurrent();
  const entry = entries.get(best)!;
  if (entry.done) return;
  entry.done = true;
  current = best;
  entry.play();
}

function observe(changes: IntersectionObserverEntry[]) {
  for (const { target, intersectionRatio } of changes) {
    const entry = entries.get(target);
    if (!entry) continue;
    entry.ratio = intersectionRatio;
    if (target === current && intersectionRatio < IN_VIEW) stopCurrent();
    // It may play again only after leaving the screen completely.
    if (intersectionRatio === 0) entry.done = false;
  }
  window.clearTimeout(settle);
  settle = window.setTimeout(pick, SETTLE_MS);
}

/**
 * Adds a preview to the touch queue and returns its cleanup. At most one plays at a time,
 * and only scrolling starts another: one ending never starts the next.
 */
export function registerTouchPreview(el: Element, preview: TouchPreview) {
  observer ??= new IntersectionObserver(observe, { threshold: [0, 0.3, IN_VIEW, 0.8, 1] });
  entries.set(el, { ...preview, ratio: 0, done: false });
  observer.observe(el);

  return () => {
    if (current === el) stopCurrent();
    observer?.unobserve(el);
    entries.delete(el);
    if (entries.size === 0) {
      window.clearTimeout(settle);
      observer?.disconnect();
      observer = undefined;
    }
  };
}
