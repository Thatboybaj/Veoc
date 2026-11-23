export type ServiceSlug = "audit" | "optimize" | "product" | "partner";
/**
 * A chip in the tools grid: a named tool or a generic working method.
 * `confirm: true` marks a named tool the team has not confirmed it uses.
 * Flagged items stay in this file for review and never render on the live page.
 * To publish one, confirm it with the owner and remove the flag.
 */
export type ServiceTool = { name: string; confirm?: boolean };
export type ServiceToolGroup = { title: string; tools: ServiceTool[] };
export type Service = {
  slug: ServiceSlug;
  index: string;
  name: string;
  /** Short name on the tools tab */
  tab: string;
  /** Completes the headline "Tools we use for [phrase]" */
  phrase: string;
  /** One sentence for the service row */
  sentence: string;
  deliverables: string[];
  toolGroups: ServiceToolGroup[];
};

export const servicesPage = {
  title: "Services",
  description:
    "Website audits, conversion and search optimization, product UI/UX and ongoing design engineering for SaaS and software teams.",
  label: "Services",
  headline: "Design engineering for conversion, demand and retention.",
  body: "One team for the website and product your customers already use, on a retainer or a one-off project.",
  cta: { label: "Book an Audit", href: "/contact" },
  toolsLabel: "Tools & Technologies",
  toolsLead: "Tools we use",
  toolsJoin: "for",
  toolsBody:
    "The stack follows the work. Each service draws on the software and methods that suit it, from the first audit through to the release that follows it.",
  toolsTabsLabel: "Choose a service",
};

const t = (...names: string[]): ServiceTool[] => names.map((name) => ({ name }));
/** Named tools from the GTM stack or brief that the team has yet to confirm. */
const unconfirmed = (...names: string[]): ServiceTool[] => names.map((name) => ({ name, confirm: true }));

export const services: Service[] = [
  {
    slug: "audit",
    index: "01",
    name: "Website Audit",
    tab: "Audit",
    phrase: "Website Audits",
    sentence: "A page-by-page review of messaging, conversion, speed, SEO and AEO that ends in a prioritized roadmap.",
    deliverables: ["Full website audit", "SEO + AEO review", "Competitive SWOT", "Prioritized roadmap"],
    toolGroups: [
      { title: "Speed and Performance", tools: t("Lighthouse", "Core Web Vitals", "Page weight") },
      {
        title: "Search and AEO",
        tools: [...t("Technical SEO", "Structured data", "Crawl rules"), ...unconfirmed("Search Console", "Firecrawl")],
      },
      { title: "Conversion Review", tools: t("Messaging", "Conversion paths", "Forms") },
      { title: "Capture and Findings", tools: t("Playwright", "Figma", "Competitive SWOT") },
    ],
  },
  {
    slug: "optimize",
    index: "02",
    name: "Optimize",
    tab: "Optimize",
    phrase: "Optimization",
    sentence: "Conversion and search work, shipped to your live site and measured against an agreed baseline.",
    deliverables: ["Landing page rebuilds", "A/B test program", "Technical SEO fixes", "Monthly reporting"],
    toolGroups: [
      { title: "Page Builds", tools: t("Figma", "Next.js", "React", "Tailwind") },
      {
        title: "Technical SEO",
        tools: [...t("Structured data", "Metadata", "Sitemaps"), ...unconfirmed("Search Console")],
      },
      { title: "Experiments", tools: t("A/B tests", "Baselines", "Monthly reporting") },
      { title: "Release Checks", tools: t("Lighthouse", "Playwright") },
    ],
  },
  {
    slug: "product",
    index: "03",
    name: "Product",
    tab: "Product",
    phrase: "Product UI/UX",
    sentence: "UI/UX and engineering for live software, so the product people signed up for is easier to keep using.",
    deliverables: ["UX audit", "Existing UI reworks", "New feature design + build", "Retention experiments"],
    toolGroups: [
      { title: "UX and Interface", tools: t("Figma", "UX audits", "User flows") },
      { title: "Front End", tools: t("Next.js", "React", "TypeScript", "Tailwind") },
      { title: "Interaction", tools: t("Motion", "Interface states") },
      { title: "Testing", tools: t("Playwright", "Accessibility checks", "Retention experiments") },
    ],
  },
  {
    slug: "partner",
    index: "04",
    name: "Partner",
    tab: "Partner",
    phrase: "Partnerships",
    sentence: "An embedded design engineering team with a dedicated project manager, shipping your roadmap month after month.",
    deliverables: ["Dedicated project manager", "Design engineering team", "Internal tools + custom builds", "Launch + rollout support"],
    toolGroups: [
      { title: "Delivery", tools: t("Project management", "Release planning") },
      { title: "Design Engineering", tools: t("Figma", "Next.js", "React", "TypeScript", "Tailwind", "Motion") },
      {
        title: "Internal Tools and AI",
        tools: [...t("Internal tools", "Custom builds"), ...unconfirmed("Claude", "Clay", "Apollo", "Firecrawl")],
      },
      { title: "Launch and Quality", tools: t("Rollout support", "Playwright", "Lighthouse") },
    ],
  },
];

/** Case study whose cover previews each service row on hover. */
export const servicePreviews: Record<ServiceSlug, string> = {
  audit: "certin",
  optimize: "pipsherpa",
  product: "afritana",
  partner: "circle",
};

/** Three opposing marquee rows covering every offer. */
export const capabilities = [
  ["Website Audits", "Conversion Design", "Landing Pages", "A/B Testing", "Funnel Reviews"],
  ["SEO", "AEO", "Structured Data", "SWOT Analysis", "Competitive Research", "Messaging"],
  ["Retention UI/UX", "UX Audits", "UI Reworks", "New Features", "Internal Tools", "Product Rollouts"],
];

export const servicesTeam = {
  label: "One Team",
  statement: "Strategy, design and engineering sit together, so what we recommend is what gets shipped.",
  roles: ["Design Engineers", "AI Engineers", "Technical Project Managers", "Brand Designers", "GTM Engineers"],
  stats: [
    { value: 4, label: "Core services" },
    { value: 5, label: "Disciplines on one team" },
    { value: 2, label: "Ways to engage: retainer or one-off" },
  ],
  casesLabel: "Case studies published",
};

export const servicesProcess = {
  label: "How We Work",
  title: "From first audit to the next release.",
  steps: [
    { title: "Audit", body: "We review the site or product, its search presence and its closest competitors.", image: "nature/step-audit-aerial-pines.jpg" },
    { title: "Prioritize", body: "Findings become a ranked roadmap, ordered by likely impact and effort.", image: "nature/step-prioritize-fog-path.jpg" },
    { title: "Design", body: "We design the fix in context, with real content and every interface state.", image: "nature/step-design-sun-rays.jpg" },
    { title: "Ship", body: "The same team builds it, checks it and releases it to your live environment.", image: "nature/step-ship-canopy.jpg" },
    { title: "Measure", body: "We read the result against an agreed baseline and feed it into the next cycle.", image: "nature/forest-glow.jpg" },
  ],
};

export const servicesClients = {
  label: "Clients",
  title: "Companies we have worked with.",
};

export const servicesWork = {
  label: "Selected Work",
  title: "See the thinking behind the work.",
  all: { label: "View all work", href: "/project" },
  slugs: ["certin", "afritana", "pepped"],
};

export const servicesWhy = {
  label: "Why Veoc Tech",
  title: "Built for teams with a live product.",
  items: [
    { title: "No handoff gap", body: "The people who design the work also build it, so detail survives into production." },
    { title: "Reasoning you can read", body: "Every recommendation comes with the evidence and tradeoffs behind it." },
    { title: "Live products first", body: "We improve what customers already use, without pausing your roadmap." },
    { title: "Flexible engagement", body: "Start with one audit or project, then move to a retainer if it fits." },
  ],
};

export const servicesCta = {
  ticker: "Let’s work together",
  body: "Tell us what you are shipping next. We will show you where to start.",
  action: { label: "Book an Audit", href: "/contact" },
};

/** Groups as shown on the live page: unconfirmed tools removed, empty groups dropped. */
export function publicToolGroups(service: Service): ServiceToolGroup[] {
  return service.toolGroups
    .map((group) => ({ ...group, tools: group.tools.filter((tool) => !tool.confirm) }))
    .filter((group) => group.tools.length > 0);
}
