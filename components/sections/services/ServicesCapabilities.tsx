import { capabilities } from "@/data/services";
import { Ticker } from "../../ui/Ticker";

/** Every capability in three opposing marquee rows. Pauses on hover. */
export function ServicesCapabilities() {
  return (
    <section aria-label="Capabilities" className="bg-paper px-(--frame) pb-[90px] lg:pb-[140px]">
      <div className="flex flex-col gap-4 overflow-hidden rounded-2xl bg-ink py-12 text-paper lg:gap-6 lg:py-20">
        {capabilities.map((row, i) => (
          <Ticker key={row[0]} speed={i === 1 ? 44 : 32} gap={0} fade={5} reverse={i === 1}>
            {row.map((item) => (
              <span
                key={item}
                className="flex items-center font-display text-[clamp(1.75rem,1.2rem+2.4vw,3.75rem)] leading-[1.15] font-light whitespace-nowrap"
              >
                {item}
                <span aria-hidden className="mx-6 size-2 rounded-full bg-paper/35 lg:mx-10 lg:size-2.5" />
              </span>
            ))}
          </Ticker>
        ))}
      </div>
    </section>
  );
}
