import type { Metadata } from "next";
import { AboutFaq } from "@/components/sections/about/AboutFaq";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { Services } from "@/components/sections/about/Services";
import { Story } from "@/components/sections/about/Story";
import { Experiences } from "@/components/sections/Experiences";
import { aboutMeta } from "@/data/about";

export const metadata: Metadata = aboutMeta;

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      {/* Light story sheet rounds off over the dark services block */}
      <section className="bg-ink">
        <Story />
        <Services />
      </section>

      <Experiences />
      <AboutFaq />
    </>
  );
}
