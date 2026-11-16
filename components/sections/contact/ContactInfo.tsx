import { Faq } from "../Faq";
import { Legacy } from "./Legacy";

/** Closing grey sheet: the approach block followed by the shared FAQ. */
export function ContactInfo() {
  return (
    <section className="rounded-b-2xl bg-paper px-(--frame) pb-(--frame)">
      <div className="flex flex-col overflow-hidden rounded-2xl bg-surface px-gutter pt-3 pb-[192px]">
        <Legacy />
        <div className="pt-5 lg:pt-0">
          <Faq />
        </div>
      </div>
    </section>
  );
}
