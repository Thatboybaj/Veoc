import { servicesCta } from "@/data/services";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";
import { GiantTicker } from "../../ui/Ticker";

/** Closing sheet. Last on the page, so it rounds off over the footer. */
export function ServicesCta() {
  return (
    <section className="rounded-b-2xl bg-paper p-(--frame)">
      <div className="flex flex-col gap-10 overflow-hidden rounded-2xl bg-ink py-16 text-paper lg:gap-14 lg:py-24">
        <GiantTicker title={servicesCta.ticker} />
        <Reveal className="flex flex-col items-start gap-6 px-gutter md:flex-row md:items-center md:justify-between">
          <p className="max-w-[440px] text-body-lg font-light">{servicesCta.body}</p>
          <Button href={servicesCta.action.href} variant="light">{servicesCta.action.label}</Button>
        </Reveal>
      </div>
    </section>
  );
}
