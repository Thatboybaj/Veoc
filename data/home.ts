import { media } from "./site";

/*
 * Content note: Veoc Tech copy. Anything marked PLACEHOLDER is a figure, price,
 * name or contact detail that was not supplied and must be confirmed.
 * Work imagery comes from brightajiboye.com/work (public/media/work); the
 * rest is still listed in IMAGERY.md.
 */
export const hero = {
  titleMuted: "Websites that convert.",
  title: "Products that retain.",
  body: "Design engineering for SaaS and software teams: audits, conversion, SEO and AEO, shipped by one team.",
  cta: { label: "Explore Our Services", href: "/services" },
  /** Background wall of shipped work (public/media/work), spread over four columns */
  wall: [
    media("work/countersign-cover.jpg"),
    media("work/verdant-services.jpg"),
    media("work/lentisca-cover.jpg"),
    media("work/audit-agent-reports.jpg"),
    media("work/ask-bright-chat.jpg"),
    media("work/sable-cover.jpg"),
    media("work/audit-agent-cover.jpg"),
    media("work/lentisca-honey.jpg"),
    media("work/verdant-cover.jpg"),
    media("work/countersign-inspector.jpg"),
    media("work/sable-catalog.jpg"),
    media("work/ask-bright-cover.jpg"),
    media("work/lentisca-pantry.jpg"),
    media("work/audit-agent-desktop.jpg"),
    media("work/verdant-hero.jpg"),
    media("work/sable-release.jpg"),
  ],
  product: {
    title: "Selected Work",
    meta: "// Six recent builds",
    href: "/project",
    backdrop: media("veoc-hero-card.jpg"),
  },
  trust: "For live software companies that want more from the website and product they already have.",
};

/**
 * The work reel: stills from shipped projects (brightajiboye.com/work),
 * cut together in the hero card and the showreel dialog.
 */
export const workReel = [
  { src: media("work/countersign-cover.jpg"), project: "Countersign", alt: "Countersign payment-verification website on a desktop and phone" },
  { src: media("work/audit-agent-cover.jpg"), project: "Website Audit Agent", alt: "Website Audit Agent landing page on a desktop monitor" },
  { src: media("work/lentisca-cover.jpg"), project: "Lentisca", alt: "Lentisca pantry brand website on a laptop and phone" },
  { src: media("work/verdant-cover.jpg"), project: "Verdant", alt: "Verdant venture studio homepage on a desktop monitor" },
  { src: media("work/ask-bright-cover.jpg"), project: "Ask Bright", alt: "Ask Bright AI assistant chat on two phones" },
  { src: media("work/sable-cover.jpg"), project: "Sable Records", alt: "Sable Records record label homepage" },
  { src: media("work/countersign-inspector.jpg"), project: "Countersign", alt: "Countersign Inspector screen giving a verdict on a payment email" },
  { src: media("work/audit-agent-reports.jpg"), project: "Website Audit Agent", alt: "Website Audit Agent report pages laid out in a spread" },
  { src: media("work/lentisca-honey.jpg"), project: "Lentisca", alt: "Lentisca thyme honey product page on a laptop and phone" },
  { src: media("work/verdant-services.jpg"), project: "Verdant", alt: "Verdant services section on a laptop and phone" },
  { src: media("work/sable-catalog.jpg"), project: "Sable Records", alt: "Sable Records catalog page with vinyl release artwork" },
  { src: media("work/ask-bright-chat.jpg"), project: "Ask Bright", alt: "Ask Bright suggested questions and an answer on two phones" },
  { src: media("work/lentisca-pantry.jpg"), project: "Lentisca", alt: "Lentisca pantry page on a desktop monitor" },
  { src: media("work/sable-release.jpg"), project: "Sable Records", alt: "Sable Records new release page" },
];

export const intro = {
  /** Lit on scroll, letter by letter. `litUntil` characters start lit. */
  statement:
    "Audit the site, sharpen the message, ship the fix. We turn the traffic you already have into pipeline, then go and earn more of it.",
  litUntil: 14,
  body: "One collaborative team of design engineers, AI engineers and technical project managers, working from a GTM engineering point of view.",
  revenue: {
    prefix: "",
    value: 3,
    suffix: "",
    caption: "Levers we work on for every client: conversion, traffic and retention.",
  },
  agents: {
    count: "4",
    label: "disciplines, one team",
    avatars: [
      media("veoc-team-de.jpg"),
      media("veoc-team-gtm.jpg"),
      media("veoc-team-tpm.jpg"),
      media("veoc-team-brand.jpg"),
    ],
  },
  speed: { value: 2, suffix: "", caption: "Ways to work with us: retainer or one-off." },
  inference: {
    title: "Continuous testing",
    caption: "Customer feedback becomes website updates on a regular cadence.",
  },
  quote: {
    text: "A website is a product. We treat it like one: audited, measured and shipped on a schedule.",
    author: "How we work at Veoc Tech",
  },
};

export const capabilities = {
  label: "Capabilities",
  body: "We close the gap between what your product does and what your website and interface actually communicate.",
  title: "Design engineering for conversion, demand and retention.",
  cta: { label: "Book an Audit", href: "/contact" },
  grid: media("qWpzthqQ4FGQWP39IeKgah1OP8.png"),
  items: [
    {
      index: "001",
      title: "Website Audits & Conversion Engineering",
      body: "A detailed audit of your site, then the design and build work that fixes it: clearer pages, faster paths to signup, tests that prove the change.",
      art: media("veoc-cap-audit.png"),
    },
    {
      index: "002",
      title: "SEO & AEO Demand Generation",
      body: "Technical SEO, content structure and answer engine optimization so buyers find you in search results and in AI answers.",
      art: media("veoc-cap-search.png"),
    },
    {
      index: "003",
      title: "Retention UI/UX & Product Engineering",
      body: "UX audits, UI reworks, new features, internal tools and custom solutions for products that are already live.",
      art: media("veoc-cap-product.png"),
    },
  ],
};

export const vision = {
  label: "Our Vision",
  /** Caption under the cycling team portraits (people come from `teamMembers` in data/about.ts). */
  teamLabel: "Veoc Tech Team",
  statement:
    "We believe your website should be your best-performing salesperson, and your product interface the reason customers stay.",
  litUntil: 0,
  body: "Most software companies do not need a new website. They need the one they have to say the right thing, load fast, rank, and get out of the buyer’s way. That is engineering work as much as design work, so we do both.",
};

export const stack = {
  note: "Built for search engines and answer engines. We structure your site so people and AI models can both find it, understand it and cite it.",
  cta: { label: "Website Audit", href: "/audit" },
  models: [
    media("SMyO8DDP1JPIhoq2Ak1dNFDpGIo.png"),
    media("ss2Osfd5P1AGF1NpgQhGgyGabA.png"),
    media("fQ71Xa5nLv0lmW62RjPI68rMDcU.png"),
    media("Yhx5rRmY8EDv8iMIG0L554Xx3k.png"),
  ],
  modelsLabel: "Answer engines we optimize for",
  features: [
    { icon: "lens", text: "Detailed audits of pages, funnels, speed and messaging." },
    { icon: "orbit", text: "SWOT-based competitive analysis to find new angles." },
    { icon: "equalizer", text: "Regular experiments, measured against a baseline." },
    { icon: "languages", text: "Structured content that search and AI answers can cite." },
  ] as const,
  /** Scrolling glyphs in the fourth icon */
  languages: ["SEO", "AEO", "CRO", "UX", "UI", "GTM", "SWOT", "A/B"],
};

/*
 * These are composite problem statements, not client testimonials, and the
 * section copy says so. Swap for real quotes (with permission) when available.
 */
export const experiences = {
  title: "Experiences",
  body: "What software teams tell us on a first call. These are composites of the problems we are hired to fix, not client quotes.",
  href: "/contact",
  listLabel: "What teams tell us",
  items: [
    {
      tag: "Conversion",
      quote: "We get the traffic. The demo form still converts under one percent and nobody can say why.",
      name: "Head of Growth",
      role: "B2B SaaS",
    },
    {
      tag: "Search + AEO",
      quote: "Competitors show up in AI answers for our own category. We are not mentioned at all.",
      name: "Marketing Lead",
      role: "Developer tools",
    },
    {
      tag: "Retention",
      quote: "People sign up, poke around for a week and leave. The product is good. The interface hides it.",
      name: "Product Lead",
      role: "Vertical SaaS",
    },
    {
      tag: "Rollouts",
      quote: "We ship features every month, and the website still describes the product we had two years ago.",
      name: "Founder",
      role: "Seed-stage software",
    },
  ],
};

export const showreel = {
  body: "A short video on how we audit, design and ship websites and products for software teams.",
  duration: "Watch the video",
  title: "Conversion by Design.",
  /** Fallback cover; the live cover is Vimeo's own thumbnail (see lib/vimeo.ts) */
  poster: media("work/countersign-cover.jpg"),
  /** Vimeo VSL played in the dialog. Swap the id to change the video. */
  video: {
    id: "1253760400",
    title: "Veoc Tech VSL",
    src: "https://player.vimeo.com/video/1253760400?autopause=0&player_id=0&app_id=58479&autoplay=1",
  },
};

export const process = {
  label: "Our Process",
  title: "From audit to shipped update. A loop we run again and again.",
  art: media("veoc-process.png"),
  grid: media("QRyW2z7jtn8Iu8Ohz7dYmwxFJo.png"),
  steps: [
    {
      title: "Detailed Website & UX Audit",
      tag: "Audit",
      body: "We go through your site and product page by page: messaging, funnels, speed, technical SEO, answer engine visibility and analytics. You get a prioritized list of what is costing you conversions and traffic, with the evidence behind each item.",
    },
    {
      title: "Competitive SWOT & Positioning",
      tag: "Position",
      body: "We map your market with a SWOT-based competitive framework, looking at how rivals communicate, where they are weak and which angles nobody owns yet. That gives us new messages worth testing and a clear story for upcoming launches.",
    },
    {
      title: "Design Engineering Sprints",
      tag: "Build",
      body: "Design engineers design and ship in the same motion: landing pages, UI reworks, new features, internal tools. Technical project managers keep scope tight and releases predictable, and brand design keeps every surface consistent.",
    },
    {
      title: "Measure, Learn, Update",
      tag: "Iterate",
      body: "Every change is measured against a baseline. Customer feedback and test results flow back into the roadmap, and the website gets updated on a regular basis instead of once every two years.",
    },
  ],
  note: "We don’t hand over a deck and leave. The same team that finds the problems designs the fixes, ships them and reports on what changed.",
  cta: { label: "Start with an Audit", href: "/contact" },
};

export const collective = {
  title:
    "We are a collaborative team of design engineers, AI engineers and technical project managers.",
  body: "Led by a design engineer, with brand design and a GTM engineering point of view running through every engagement.",
  cta: { label: "Our Story", href: "/about" },
};

/*
 * Team cards (also the About page team section). `kind` marks the founder
 * and the three role cards, which describe the role and use renders;
 * PLACEHOLDER: add names and portraits when you want people there.
 */
export const team = [
  {
    name: "Olayinka Adeyefa",
    role: "Creative Director",
    kind: "founder" as const,
    photo: media("team/olayinka-adeyefa.webp"),
    /** New team portrait for the home page "Collective" cards (About keeps `photo`). */
    cardPhoto: media("team/team-07.webp"),
    alt: "Portrait of Olayinka Adeyefa",
    /** Longer bio for the About page team section. */
    bio: "Olayinka is the Creative Director of Veoc Tech. The studio runs on one idea: the people who design the page also build it, so speed, accessibility and conversion are decided in the same place, at the same time.",
    quote:
      "We bring design engineers, AI engineers and technical project managers together as one team, so software companies get more out of the websites and products they already have.",
  },
  {
    name: "AI Engineer",
    kind: "role" as const,
    role: "Automation, agents and AEO",
    photo: media("team/team-08.webp"),
    alt: "Portrait of the Veoc Tech AI Engineer",
    quote:
      "We build the AI features, internal tools and automations behind the interface, and make sure answer engines can find, understand and cite your product when buyers ask about your category.",
  },
  {
    name: "Technical Project Manager",
    kind: "role" as const,
    role: "Scope, cadence, delivery",
    photo: media("team/team-05.webp"),
    alt: "Portrait of the Veoc Tech Technical Project Manager",
    quote:
      "We turn an audit into a plan a team can actually ship: what goes first, who owns it, when it lands and how we will know it worked. You always know what is in flight and what is next.",
  },
  {
    name: "Senior Product Engineer",
    kind: "role" as const,
    role: "Design and build, together",
    photo: media("team/team-01.webp"),
    alt: "Portrait of the Veoc Tech Senior Product Engineer",
    quote:
      "The people who design the page also build it. That removes the handoff where intent gets lost, and it means performance, accessibility and conversion are decided in the same place, at the same time.",
  },
];
/* PLACEHOLDER: real profile links. */
export const teamSocials = [
  { label: "X", href: "https://x.com", icon: "x" },
  { label: "GitHub", href: "https://github.com", icon: "github" },
] as const;
export const teamCardTexture = media("ssKw1Uch7OIVz4Suw9U15iwfys.jpg");

export const pricing = {
  title: "Pricing",
  body: "Work with us as a one-off project or keep the team on a monthly retainer. Same people either way.",
  toggle: { project: "One-off", retainer: "Retainer", note: "(Monthly)" },
  unit: { project: "/project", retainer: "/mo" },
  billing: { project: "USD, fixed scope", retainer: "USD, billed monthly" },
  cta: { label: "Get started", href: "/contact" },
  texture: media("lu9xdgbj7zB5GkewV6UCW9Y68.jpg"),
  /* PLACEHOLDER: every price below is illustrative. Set real figures before launch. */
  plans: [
    {
      name: "Audit",
      project: 3500,
      retainer: 1500,
      summary: "Find what is costing you conversions.",
      features: ["Full website audit", "SEO + AEO review", "Competitive SWOT", "Prioritized roadmap"],
      featured: false,
    },
    {
      name: "Optimize",
      project: 9000,
      retainer: 4500,
      summary: "Conversion and traffic work, shipped.",
      features: ["Landing page rebuilds", "A/B test program", "Technical SEO fixes", "Monthly reporting"],
      featured: false,
    },
    {
      name: "Product",
      project: 18000,
      retainer: 8000,
      summary: "UI/UX for live software.",
      features: ["UX audit", "Existing UI reworks", "New feature design + build", "Retention experiments"],
      featured: true,
    },
    {
      name: "Partner",
      project: 35000,
      retainer: 15000,
      summary: "An embedded product team.",
      features: [
        "Dedicated project manager",
        "Design engineering team",
        "Internal tools + custom builds",
        "Launch + rollout support",
      ],
      featured: false,
    },
  ],
};

export const faq = {
  label: "Common Queries",
  body: "How engagements work, what an audit covers and what you get at the end of it.",
  title: "Everything you need to know about working with us.",
  cta: { label: "Ask a Question", href: "/contact" },
  items: [
    {
      q: "Who do you work with?",
      a: "Live companies, mostly software, SaaS and tech, that already have a website and a product in market and want more out of both. We are a better fit for teams with real traffic and users than for pre-launch ideas.",
    },
    {
      q: "What does a website audit cover?",
      a: "Messaging and positioning, page structure, conversion paths, forms, speed, technical SEO, answer engine visibility, analytics setup and a competitive comparison. You get a prioritized roadmap, not just a list of findings.",
    },
    {
      q: "What is AEO and why does it matter?",
      a: "Answer engine optimization is making sure AI assistants and AI search results can find, understand and cite your product. Buyers increasingly ask an AI before they search, so we treat it alongside SEO rather than instead of it.",
    },
    {
      q: "Do you only design, or do you build too?",
      a: "Both. Our design engineers design and ship production code, working in your stack or alongside your developers. That covers marketing sites, UI reworks, new features, internal tools and custom solutions.",
    },
    {
      q: "Retainer or one-off project: which should we choose?",
      a: "One-off projects suit a defined outcome such as an audit, a landing page rebuild or a single feature. A retainer suits continuous optimization, where feedback and test results turn into regular updates.",
    },
    {
      q: "Can you work with our existing marketing team?",
      a: "Yes. Much of our work augments a marketing strategy that already exists: sharpening product communication, planning rollouts for new products and making sure the website keeps up with what you ship.",
    },
    {
      q: "How do you measure whether it worked?",
      a: "We agree a baseline and the metrics that matter before we start, usually conversion rate, qualified traffic and retention. Every change is measured against that baseline and reported back to you.",
    },
  ],
};

export const insights = {
  title: "Insights",
  body: "Working notes on conversion, search, answer engines and product UX, written for founders and growth and product leads at software companies.",
  cta: { label: "All articles", href: "/articles" },
};
