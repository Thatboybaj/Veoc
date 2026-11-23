export type NavLink = { label: string; href: string; external?: boolean };
export type Img = { src: string; width: number; height: number; alt: string };

/** Helper for files in /public/media (template assets, to be replaced; see IMAGERY.md). */
export const media = (file: string) => `/media/${file}`;

/** 30-minute call booking page. Every "book a call / schedule a meeting" link uses this. */
const calendly = "https://calendly.com/xd-olayinka/30min";

export const site = {
  name: "Veoc Tech",
  /* PLACEHOLDER: set NEXT_PUBLIC_SITE_URL to the live domain when deploying. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://veoctech.com").replace(/\/$/, ""),
  headline: "Design Engineering Studio for SaaS Teams",
  shareImage: media("veoc-hero-dark-a.jpg"),
  founder: { name: "Olayinka Adeyefa", role: "CEO & Design Engineering Lead" },
  description:
    "Design engineering studio for SaaS and software teams. Website audits, conversion optimization, SEO and AEO, and retention-focused UI/UX.",
  nav: [
    { label: "Work", href: "/project" },
    { label: "Services", href: "/services" },
    { label: "Insights", href: "/articles" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Studio", href: "/about" },
  ] satisfies NavLink[],
  calendly,
  /** Nav button (desktop and mobile menu): books a 30-minute audit call directly */
  cta: { label: "Book an Audit", href: calendly },
  news: {
    tag: "//VEOC",
    text: "Now booking website audits and design engineering retainers for SaaS and software teams. Start with an audit, then keep us on to ship the roadmap: conversion, search and retention work on a regular release cadence.",
  },
  footer: {
    blurb:
      "Design engineering for conversion, search and retention. Get an occasional note on what we are testing and what is working.",
    emailPlaceholder: "you@company.com",
    subscribe: "Subscribe",
    followLabel: "Follow Us:",
    /* PLACEHOLDER: replace with Veoc Tech's real profiles. */
    socials: [
      { label: "X", href: "https://x.com", icon: "x" },
      { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
      { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
      { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    ] as const,
    columns: [
      {
        title: "Quick Links",
        links: [
          { label: "Home", href: "/" },
          { label: "Website Audit", href: "/audit" },
          { label: "Work", href: "/project" },
          { label: "Insights", href: "/articles" },
        ],
      },
      {
        title: "Studio",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Contact Us", href: "/contact" },
          { label: "Pricing", href: "/#pricing" },
          { label: "Book an Audit", href: "/contact" },
        ],
      },
      {
        title: "Policies",
        links: [
          { label: "Terms & Conditions", href: "/policies/terms-conditions" },
          { label: "Privacy Policy", href: "/policies/privacy-policy" },
        ],
      },
    ] satisfies { title: string; links: NavLink[] }[],
    background: {
      src: media("nature/footer-misty-forest.jpg"),
      width: 2688,
      height: 1152,
      alt: "",
    } satisfies Img,
  },
};
