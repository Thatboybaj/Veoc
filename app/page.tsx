import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Works } from "@/components/sections/Works";
import { Capabilities } from "@/components/sections/Capabilities";
import { Vision } from "@/components/sections/Vision";
import { Stack } from "@/components/sections/Stack";
import { Experiences } from "@/components/sections/Experiences";
import { ShowreelSection } from "@/components/sections/ShowreelSection";
import { Process } from "@/components/sections/Process";
import { Collective } from "@/components/sections/Collective";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Insights } from "@/components/sections/Insights";
import { JsonLd } from "@/components/ui/JsonLd";
import { faq } from "@/data/home";
import { site } from "@/data/site";
import { faqLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({ title: site.headline, description: site.description, path: "/" }),
  title: { absolute: `${site.name} | ${site.headline}` },
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(faq.items)} />
      <Hero />
      <Intro />

      {/* Light "Works" sheet rounds off over the dark capabilities block */}
      <section className="bg-ink">
        <Works />
        <Capabilities />
        <Vision />
        <Stack />
      </section>

      <Experiences />
      <ShowreelSection />

      <section className="bg-paper">
        <div className="flex flex-col gap-[160px] rounded-b-2xl bg-ink px-gutter pt-[150px] pb-[130px] text-paper lg:gap-[250px] lg:pt-[250px] lg:pb-[200px]">
          <Process />
          <Collective />
        </div>
      </section>

      <Pricing />

      <section className="rounded-b-2xl bg-paper px-(--frame) pb-(--frame)">
        <div className="flex flex-col gap-[110px] overflow-hidden rounded-2xl bg-surface px-gutter py-3 lg:gap-[180px]">
          <Faq />
          <Insights />
        </div>
      </section>
    </>
  );
}
