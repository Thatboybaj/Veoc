import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { contactMeta } from "@/data/contact";

export const metadata: Metadata = contactMeta;

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
    </>
  );
}
