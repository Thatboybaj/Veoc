import { Faq } from "../Faq";

/** Closing sheet: the shared FAQ block on its own grey panel. */
export function AboutFaq() {
  return (
    <section className="rounded-b-2xl bg-paper px-(--frame) pb-(--frame)">
      <div className="overflow-hidden rounded-2xl bg-surface px-gutter pt-8 pb-[192px] lg:pt-3">
        <Faq />
      </div>
    </section>
  );
}
