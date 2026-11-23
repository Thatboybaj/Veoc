import { Faq } from "../Faq";

/** Shared FAQ panel. As the last sheet on a page it rounds off over the footer. */
export function ProjectsFaq({ last = true }: { last?: boolean }) {
  return (
    <section className={`bg-paper px-(--frame) ${last ? "rounded-b-2xl pb-(--frame)" : ""}`}>
      <div className="overflow-hidden rounded-2xl bg-surface px-gutter pt-3 pb-[132px] lg:pb-[192px]">
        <Faq />
      </div>
    </section>
  );
}
