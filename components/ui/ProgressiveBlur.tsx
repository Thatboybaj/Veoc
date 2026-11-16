/**
 * Stacked backdrop blurs, each masked to a band, so the blur ramps up
 * smoothly towards one edge (the reference's "Blur Gradient" component).
 */
const LAYERS = [0.3, 0.6, 1.25, 2.5, 5];

export function ProgressiveBlur({ to = "top", className = "" }: { to?: "top" | "bottom"; className?: string }) {
  const dir = to === "top" ? "to top" : "to bottom";
  const step = 100 / (LAYERS.length + 1);
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      {LAYERS.map((blur, i) => {
        const a = i * step;
        const mask =
          i === LAYERS.length - 1
            ? `linear-gradient(${dir}, transparent ${a}%, #000 ${a + step}%)`
            : `linear-gradient(${dir}, transparent ${a}%, #000 ${a + step}%, #000 ${a + 2 * step}%, transparent ${a + 3 * step}%)`;
        return (
          <div
            key={blur}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        );
      })}
    </div>
  );
}
