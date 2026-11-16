import { Faq } from "../Faq";

/** Shared FAQ panel. It is the last sheet on the page, so it rounds off over the footer. */
export function ArticlesFaq() {
  return (
    <section className="rounded-b-2xl bg-paper px-(--frame) pb-(--frame)">
      <div className="overflow-hidden rounded-2xl bg-surface px-gutter pt-3 pb-[132px] lg:pb-[192px]">
        <Faq />
      </div>
    </section>
  );
}
