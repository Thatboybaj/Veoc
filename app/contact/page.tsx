import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { contactMeta } from "@/data/contact";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ ...contactMeta, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
    </>
  );
}
