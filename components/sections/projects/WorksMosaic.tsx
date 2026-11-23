import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { TileArrow, WorkTile } from "./WorkTile";

/** Measured row widths, repeating every three rows. */
const ROWS: [number, number][] = [
  [812, 538],
  [579, 771],
  [744, 607],
];

/** Share of the row for slot `i`, or 1 when the slot is alone on the last row. */
function tileShare(i: number, total: number) {
  if (i === total - 1 && i % 2 === 0) return 1;
  const row = ROWS[Math.floor(i / 2) % ROWS.length];
  return row[i % 2] / (row[0] + row[1]);
}

/**
 * The first tile of a row takes its exact share. The second fills what is left, starting
 * 1px under its share so sub-pixel rounding can never push it onto a new line.
 */
const slotClass = (i: number) =>
  i % 2 === 0
    ? "lg:flex-[0_0_calc((100%_-_10px)_*_var(--tile))]"
    : "lg:flex-[1_1_calc((100%_-_10px)_*_var(--tile)_-_1px)]";

function StartProjectTile() {
  return (
    <Link
      href="/contact"
      className="group flex aspect-[4/3] flex-col justify-between rounded-md bg-ink p-6 text-paper lg:aspect-auto lg:h-[520px] lg:rounded-[33px] lg:p-[45px]"
    >
      <h2 className="max-w-[420px] text-[clamp(2.0625rem,1.436rem+2.571vw,3.75rem)] leading-[1.125] font-normal tracking-[-0.03em]">
        Start a project
      </h2>
      <span className="flex items-end justify-between gap-6">
        <span className="max-w-[300px] text-body text-paper/75">
          Tell us what you are building and where it is stuck.
        </span>
        <TileArrow className="size-10 bg-paper text-ink lg:size-[52px]" />
      </span>
    </Link>
  );
}

/** Portfolio mosaic: paired rows on desktop, closing on an ink "Start a project" tile. */
export function WorksMosaic({ items }: { items: Project[] }) {
  const total = items.length + 1;
  const slotStyle = (i: number) => ({ "--tile": tileShare(i, total).toFixed(5) }) as CSSProperties;

  return (
    <section aria-label="Case studies" className="bg-paper px-gutter pb-[80px]">
      <ul className="flex flex-col gap-[30px] lg:flex-row lg:flex-wrap lg:gap-2.5">
        {items.map((project, i) => (
          <li key={project.slug} style={slotStyle(i)} className={`min-w-0 ${slotClass(i)}`}>
            <WorkTile
              project={project}
              priority={i < 2}
              sizes={`(min-width: 1200px) ${Math.round(tileShare(i, total) * 100)}vw, 100vw`}
            />
          </li>
        ))}
        <li style={slotStyle(items.length)} className={`min-w-0 ${slotClass(items.length)}`}>
          <StartProjectTile />
        </li>
      </ul>
    </section>
  );
}
