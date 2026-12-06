import { policyChrome, type Policy } from "@/data/policies";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

export function PolicyHero({ policy }: { policy: Policy }) {
  return (
    <section className="bg-ink p-(--frame) text-paper">
      <div className="flex flex-col gap-5 px-5 pt-[130px] pb-5 lg:pt-[160px] lg:pr-3 lg:pl-10">
        <Reveal onLoad>
          <h1 className="text-h1 font-medium">{noOrphan(policy.title)}</h1>
        </Reveal>
        <Reveal onLoad delay={0.1}>
          <p className="text-body font-light">
            {policyChrome.updatedLabel}&nbsp; <time dateTime={policy.updated.iso}>{policy.updated.label}</time>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
