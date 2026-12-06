import Image from "next/image";

type WorkWallProps = {
  /** Image URLs, spread across the columns in order */
  images: string[];
  columns?: number;
  className?: string;
};

/**
 * A tilted wall of shipped work: columns of screenshots that drift slowly in
 * alternate directions. Each column's list is rendered twice so the drift
 * loops without a seam. Decorative; it holds still for reduced motion.
 */
export function WorkWall({ images, columns = 4, className = "" }: WorkWallProps) {
  const cols = Array.from({ length: columns }, (_, c) => images.filter((_, i) => i % columns === c));

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute left-1/2 top-1/2 flex w-[180%] -translate-x-1/2 -translate-y-1/2 rotate-[-12deg] skew-x-[6deg] gap-4 md:w-[130%] lg:w-[115%] lg:gap-5">
        {cols.map((col, c) => (
          <div key={c} className="flex-1 overflow-visible" style={{ marginTop: c % 2 ? "-18%" : "0" }}>
            <div
              className={`flex flex-col gap-4 motion-reduce:animate-none lg:gap-5 ${
                c % 2 ? "animate-wall-down" : "animate-wall-up"
              }`}
              style={{ animationDuration: `${70 + c * 12}s` }}
            >
              {[...col, ...col].map((src, i) => (
                <div key={`${src}-${i}`} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink-soft">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 1200px) 30vw, (min-width: 810px) 35vw, 45vw"
                    priority={i === 0}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
