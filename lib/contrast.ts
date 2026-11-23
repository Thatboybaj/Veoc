const channel = (value: number) => {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return 0.2126 * channel(n >> 16) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};

const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/** Whichever of ink (#1a1a1a) or paper (#fff) has the higher WCAG contrast on this color. */
export function readableOn(hex: string): "ink" | "paper" {
  const bg = luminance(hex);
  return ratio(bg, luminance("#1a1a1a")) >= ratio(bg, 1) ? "ink" : "paper";
}
