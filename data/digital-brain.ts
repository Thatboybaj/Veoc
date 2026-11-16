import { media } from "./site";

const purchaseHref = "/contact";

export const meta = {
  title: "Website Audit",
  description:
    "A detailed audit of your website and product: conversion, traffic, SEO, AEO and UX, delivered as a prioritized roadmap.",
};

export const hero = {
  background: media("w75Htm3EMyaVPyezz0MRi3jeE3U.jpeg"),
  proof: {
    label: "For SaaS, software and tech teams",
    avatars: [
      media("2jfGwg9j23wnTy8hryN5C9OGR84.jpg"),
      media("ohsFgOykFQhHVTtmKUZxlqXbOGs.jpg"),
      media("M0S3tDLvI3YVp70AwfFNcHVq9U.jpg"),
      media("1cWxyH3NULyTRplCQ1ZfKK2g.jpg"),
    ],
  },
  title: "Find What Your Website Is Costing You",
  body: "A detailed audit of conversion, traffic and UX, delivered as a prioritized roadmap your team can ship.",
  cta: { label: "Book an Audit", href: purchaseHref },
};

export type Stat = { prefix?: string; value: number; suffix?: string; body: string };

/* What the audit covers. Counts describe scope, not client results. */
export const stats: Stat[] = [
  {
    value: 6,
    body: "Areas reviewed: messaging, conversion, speed, SEO, AEO and analytics.",
  },
  {
    value: 3,
    body: "Outcomes every finding is tied to: conversion, traffic or retention.",
  },
  {
    value: 2,
    body: "Ways to act on it: a one-off project or an ongoing retainer.",
  },
  {
    value: 1,
    body: "Prioritized roadmap at the end, ordered by impact and effort.",
  },
];

/** Audit workspace: headline panel with a browser-window product mock. */
export const command = {
  title: "One Workspace for the Whole Audit",
  body: "Every page, funnel and finding in one place, reviewed with you on a call, not dropped in your inbox as a PDF.",
  background: media("GepZE73i97OoC6slhu2yoCIDMU.jpg"),
  mock: {
    alt: "Veoc Tech audit workspace: a scheduled page review with a walkthrough call in progress.",
    url: "App.com",
    user: {
      name: "Shannon Amanda",
      role: "Admin",
      avatar: media("X69CSaL5GOIA9ZgjxkdlXWjG7w.jpg"),
    },
    assistant: {
      title: "Audit Assistant",
      prompt: "Which page should we review?",
      wave: media("EN5qmomOAWObQ8Fy9alqxLF90.png"),
    },
    brand: "VEOC TECH",
    team: [
      media("ohsFgOykFQhHVTtmKUZxlqXbOGs.jpg"),
      media("tPYkIwImGTYNrIWUAK9mkYyUgw.jpg"),
      media("d4SpmpLmhUfMZkWsTOukrdAmhg.jpg"),
      media("F8ur4MxzltB6kcNMHbY8uVKQbg.jpg"),
    ],
    search: "Type here to search..",
    download: "Download",
    heading: "Scheduled Page Reviews",
    tabs: ["Blocks", "Table", "Calendar"],
    filters: { label: "Filters", count: "2" },
    interview: {
      title: "Review: Pricing Page",
      rows: [
        { label: "Date:", value: "Nov 18, 2026" },
        { label: "Focus:", value: "Conversion" },
      ],
    },
    /** Pexels clip 8135208 (linked, not hosted, by the template) */
    video: media("pexels-8135208.mp4"),
  },
};

export const useCases = {
  scoping: {
    title: "A Roadmap, Not a Report",
    body: "Each finding is scored by impact and effort, then ordered into a plan: what to fix first, what to test and what to leave alone.",
    background: media("b3R0ScBcGyHa1gEql4VN0mjGHI.jpg"),
    mock: {
      alt: "Animated preview: the model works through a checklist while a collaborator picks between two options.",
      heading: "Auditing your funnel",
      cursor: "You",
      thumbs: [media("LZFiE1o095sCsda8XwvDM3WGxQ.jpg"), media("m3Q8AQRFXHyrzFTBaIiAYFUKtyA.jpg")],
    },
  },
  growth: {
    title: "Search and Answer Engine Visibility",
    body: "We check how you rank, how AI assistants describe you and which competitors they cite instead, then show what to change so you are the answer.",
    background: media("z3CsrufU15YvW5kPo5onobY75U.jpg"),
    mock: {
      alt: "Animated preview: a short chat asking an AI assistant to recommend a product in your category.",
      placeholder: "Ask about your category…",
      tools: "Tools",
      avatar: media("n4uVG7HrbThd1MilrRtZPq0QCs.jpeg"),
      messages: [
        { from: "ai", text: "What are you looking for?" },
        { from: "user", text: "Best tool for my team?" },
      ] satisfies { from: "ai" | "user"; text: string }[],
    },
  },
};

export type FeatureIcon = "shield" | "brain" | "gauge" | "plugs";

export const overview = {
  /** Lit on scroll, letter by letter. `litUntil` characters start lit. */
  statement:
    "The audit isn’t a one-time document; it’s the first pass of a loop we keep running, where every result and every piece of customer feedback shapes the next update.",
  litUntil: 9,
  cta: { label: "Book an Audit", href: purchaseHref },
  label: "What You Get",
  body: "A written audit, a walkthrough call and a prioritized roadmap. Take it to your own team as a one-off project, or keep us on a retainer to design, build and measure the fixes with you.",
  features: [
    {
      icon: "shield",
      body: "Technical review: speed, accessibility, tracking, indexing and structured data.",
    },
    {
      icon: "brain",
      body: "Messaging review: positioning, page structure and a SWOT-based look at your competitors.",
    },
    {
      icon: "gauge",
      body: "Conversion review: funnels, forms, calls to action and where visitors drop off.",
    },
    {
      icon: "plugs",
      body: "A plan that plugs into your team: priorities, owners and what to measure.",
    },
  ] satisfies { icon: FeatureIcon; body: string }[],
};
