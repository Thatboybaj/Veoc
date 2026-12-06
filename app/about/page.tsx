import type { Metadata } from "next";
import { AboutFaq } from "@/components/sections/about/AboutFaq";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { Services } from "@/components/sections/about/Services";
import { Story } from "@/components/sections/about/Story";
import { Team } from "@/components/sections/about/Team";
import { Experiences } from "@/components/sections/Experiences";
import { aboutMeta } from "@/data/about";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ ...aboutMeta, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      {/* Light story sheet rounds off over the dark services and team blocks */}
      <section className="bg-ink">
        <Story />
        <Services />
        <Team />
      </section>

      <Experiences />
      <AboutFaq />
    </>
  );
}
