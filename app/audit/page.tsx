import type { Metadata } from "next";
import { meta } from "@/data/digital-brain";
import { Faq } from "@/components/sections/Faq";
import { BrainCommand } from "@/components/sections/digital-brain/BrainCommand";
import { BrainHero } from "@/components/sections/digital-brain/BrainHero";
import { BrainOverview } from "@/components/sections/digital-brain/BrainOverview";
import { BrainStats } from "@/components/sections/digital-brain/BrainStats";
import { BrainUseCases } from "@/components/sections/digital-brain/BrainUseCases";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: meta.title, description: meta.description, path: "/audit" });

export default function DigitalBrainPage() {
  return (
    <>
      <BrainHero />
      <BrainStats />

      <section className="flex flex-col gap-3 bg-paper px-(--frame) pb-(--frame)">
        <BrainCommand />
        <BrainUseCases />
      </section>

      {/* Last sheet rounds off so the fixed footer shows behind it */}
      <section className="rounded-b-2xl bg-paper px-(--frame) pb-(--frame)">
        <div className="overflow-hidden rounded-2xl bg-surface px-gutter pt-3 pb-[192px]">
          <BrainOverview />
          {/* Same FAQ block as the home page */}
          <div className="pt-5 lg:pt-0">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
