import { media, type Img } from "./site";

export const aboutMeta = {
  title: "About",
  description:
    "Veoc Tech is a design engineering studio that helps software companies get more conversions, traffic and retention out of their websites and products.",
};

export const aboutHero = {
  title: "We help software companies get more out of the websites and products they already have.",
  body: "Veoc Tech is a design studio built around design engineering. We audit websites, fix what is costing conversions, drive demand through SEO and AEO, and rework live product interfaces so customers stay. We work with SaaS, software and tech companies on retainers and one-off projects.",
  cta: { label: "Get started", href: "/contact" },
};

export const story = {
  image: {
    src: media("team/team-group-original.webp"),
    width: 4032,
    height: 1785,
    alt: "The Veoc Tech team in the studio: five standing behind three seated in office chairs",
  } satisfies Img,
  label: "Our Story",
  title: "Why Veoc Tech works the way it does",
  cta: { label: "Talk to Us", href: "/contact" },
  paragraphs: [
    "Veoc Tech started from a pattern we kept seeing in software companies: good products sitting behind websites that undersell them. The traffic was there and the product was strong, but the page did not say the right thing, the signup path leaked, and nobody owned the gap between marketing and engineering. Fixing it took a designer, a developer, a strategist and someone to keep them moving, usually from four different places.",
    "So we put those people on one team. Technical project managers, design engineers and brand designers work together, with a GTM engineering point of view, on the same problem at the same time. We start with a detailed audit, run a SWOT-based competitive analysis to find angles worth testing, and then design and ship the changes ourselves. Customer feedback and results feed the next round, so the website and the product keep improving on a regular basis.",
  ],
  /* Counts that describe how we work, not client results. */
  stats: [
    {
      value: 4,
      prefix: "",
      suffix: "",
      caption: "Disciplines on every engagement: project management, design engineering, brand design and GTM engineering.",
    },
    {
      value: 3,
      prefix: "",
      suffix: "",
      caption: "Outcomes we optimize for: conversion, qualified traffic and customer retention.",
    },
    {
      value: 2,
      prefix: "",
      suffix: "",
      caption: "Ways to engage: an ongoing monthly retainer or a one-off, fixed-scope project.",
    },
    {
      value: 1,
      prefix: "",
      suffix: "",
      caption: "Team from audit to shipped update, with no handoff between strategy, design and build.",
    },
  ],
};

export const services = {
  label: "Service Offering",
  /** Lit on scroll, letter by letter. `litUntil` characters start lit. */
  statement: "We design, build and optimize the surfaces your customers actually touch.",
  litUntil: 0,
  body: "From the first search or AI answer that mentions you, to the landing page, to the product interface people use every day. We work on each step with the same team, so the message and the experience stay consistent.",
  logosLabel: "Companies we have worked with",
  /** `glyph` is the path of a 100 × 100 mark. */
  items: [
    {
      title: "Website Audits",
      body: "A detailed review of messaging, funnels, speed, SEO and analytics, ending in a prioritized roadmap.",
      glyph:
        "M25 50C25 63.807 36.193 75 50 75V100C22.386 100 0 77.614 0 50ZM75 50C75 63.807 86.193 75 100 75V100C72.386 100 50 77.614 50 50ZM25 0C25 13.807 36.193 25 50 25V50C22.386 50 0 27.614 0 0ZM75 0C75 13.807 86.193 25 100 25V50C72.386 50 50 27.614 50 0Z",
    },
    {
      title: "Conversion & Demand",
      body: "Design engineering for landing pages and funnels, plus SEO and AEO to bring in the right traffic.",
      glyph:
        "M25 50H25.195L12.5 37.109L0 25V0H25L50 25V25.195L62.891 12.5L75 0H100V25L75 50H50V75L37.5 87.109L24.805 100H0V75ZM100 75L87.5 87.109L74.805 100H50V75L75 50H100Z",
    },
    {
      title: "Retention UI/UX",
      body: "UX audits, UI reworks and new features for live products, so customers find the value and stay.",
      glyph:
        "M65.625 68.75C65.625 86.009 51.634 100 34.375 100H31.25C13.991 100 0 86.009 0 68.75ZM100 68.75C100 86.009 86.009 100 68.75 100V68.75ZM32.813 0C50.934 0 65.625 14.691 65.625 32.813C65.625 50.934 50.934 65.625 32.813 65.625C14.691 65.625 0 50.934 0 32.813C0 14.691 14.691 0 32.813 0ZM68.75 0C86.009 0 100 13.991 100 31.25V34.375C100 51.634 86.009 65.625 68.75 65.625Z",
    },
    {
      title: "Strategy & Rollouts",
      body: "SWOT-based competitive analysis, product communication and launch plans for what you ship next.",
      glyph:
        "M25 75C25 88.807 13.807 100 0 100V75C0 61.193 11.193 50 25 50ZM50 50C63.807 50 75 61.193 75 75V100C61.193 100 50 88.807 50 75C50 88.807 38.807 100 25 100V75C25 61.193 36.193 50 50 50ZM75 50C88.807 50 100 61.193 100 75V100C86.193 100 75 88.807 75 75ZM0 0C13.807 0 25 11.193 25 25V50C11.193 50 0 38.807 0 25ZM75 25C75 38.807 63.807 50 50 50C36.193 50 25 38.807 25 25V0C38.807 0 50 11.193 50 25C50 11.193 61.193 0 75 0ZM100 25C100 38.807 88.807 50 75 50V25C75 11.193 86.193 0 100 0Z",
    },
  ],
};

export type TeamMemberSlot = { role: string; photo: string; alt: string };

/*
 * People on the About page team grid, shown by role only (no names), in display
 * order: seniors and the Creative Director on the top row, then everyone else,
 * with juniors at the far right. Portraits are cropped so every head is the same
 * size and height. Add or remove entries to change the number of slots.
 */
const member = (n: number, role: string): TeamMemberSlot => ({
  role,
  photo: media(`team/team-${String(n).padStart(2, "0")}.webp`),
  alt: `Portrait of the Veoc Tech ${role}`,
});

export const teamMembers: TeamMemberSlot[] = [
  member(1, "Senior Product Engineer"),
  member(2, "Senior Digital Designer"),
  member(6, "Senior Digital Designer"),
  member(7, "Creative Director"),
  member(5, "Technical Project Manager"),
  member(8, "AI Engineer"),
  member(3, "Junior GTM Engineer"),
  member(4, "Junior Marketing Engineer"),
];

/*
 * Team section copy. The founder card comes from `team` in data/home.ts;
 * the people grid from `teamMembers` above.
 */
export const aboutTeam = {
  label: "The Team",
  title: "One team, from the first audit to the shipped update.",
  body: "AI engineering, technical project management, design engineering and brand design, working as one team with no handoff between strategy, design and build.",
  founderTag: "Founder",
  rolesLabel: "The people",
  cta: {
    title: "Work with the team",
    body: "Want this team on your website or product? Start with a message.",
    label: "Contact Us",
    href: "/contact",
  },
};
