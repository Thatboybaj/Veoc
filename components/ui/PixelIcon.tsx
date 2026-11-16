/**
 * The animated pixel chevron used inside every button.
 * A 10 × 5 grid of 3 px cells; the chevron pattern repeats every 4 columns
 * and is stepped one cell at a time (CSS `steps()`), like the reference's
 * frame-by-frame "Animation N" component.
 */
const CHEVRON: [number, number][] = [
  [1, 0], [2, 0], [2, 1], [3, 1], [3, 2], [4, 2], [3, 3], [2, 3], [1, 4], [2, 4],
];

export function PixelIcon({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const width = compact ? 16 : 30;
  return (
    <svg
      aria-hidden
      width={width}
      height={15}
      viewBox={`${compact ? 7 : 0} 0 ${width} 15`}
      className={`overflow-hidden ${className}`}
      shapeRendering="crispEdges"
    >
      <g className="animate-pixel group-hover/btn:[animation-duration:0.5s]" fill="currentColor">
        {[-4, 0, 4, 8].map((offset) =>
          CHEVRON.map(([x, y]) => (
            <rect key={`${offset}-${x}-${y}`} x={(x + offset) * 3} y={y * 3} width={3} height={3} />
          )),
        )}
      </g>
    </svg>
  );
}
