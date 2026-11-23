import { media } from "../site";
import { legacyBlank } from "./stub";
import type { Project, Retrospective, WebsiteCase } from "./types";

const c = (file: string) => media(`cases/circle/${file}.webp`);

const circleCase: WebsiteCase = {
  accent: "#004fff",
  tint: "#eef6ff",
  deep: "#061a57",
  logo: { src: media("cases/circle/logo.png"), width: 276, height: 100 },
  url: "https://www.circlehq.co/",
  tagline: "One platform, eight clear reasons to choose it",
  heroImage: {
    src: c("hero"),
    alt: "Circle Send Campaigns page with the headline Drive Engagement and Conversions with Targeted Campaigns above a campaign analytics chart",
  },
  about: {
    label: "About Project",
    body: "Circle is a customer engagement platform that brings email, SMS, push, WhatsApp, a shared inbox, automations and an AI agent into one workspace. The website had to make that breadth feel like one coherent product, while giving each capability a page specific enough to answer the question that brought a visitor there.",
  },
  showcase: [
    {
      src: c("skeleton"),
      alt: "Circle feature page section with a centered heading above a split card pairing Email Campaigns copy with the campaign editor",
    },
    {
      src: c("mobile"),
      alt: "Three phone layouts of the Circle site: the Send Campaigns hero, stacked feature cards and the pricing page",
    },
  ],
  challenge: {
    label: "Challenges & Solutions",
    problem: "A platform that does many things is hard to explain quickly. List every channel on one page and a visitor sees a catalog with no starting point. Split them with no shared logic and the product starts to look like separate tools. Circle needed both: a single story for the platform and a precise answer for each job.",
    solution: "A hub-and-spoke structure. The landing page introduces the whole platform and routes outward, while eight feature pages share one three-part skeleton: a focused hero with real product UI, a body of capability blocks, and a shared closing call to action. Pricing gets its own page, and every layout has a designed mobile version.",
  },
  process: {
    label: "Process",
    title: "How the structure holds together",
    body: "Each stage answered one question: how does a broad product stay easy to understand, whichever page a visitor lands on first?",
    stages: [
      { name: "Structure", items: ["Hub-and-spoke map", "One page per capability", "Features menu"] },
      { name: "Template", items: ["Hero pattern", "Split capability cards", "Shared closing block"] },
      { name: "Product UI", items: ["Dashboard views", "Editor and inbox", "Reports and roles"] },
      { name: "Conversion", items: ["Four-tier pricing", "Plan comparison", "Mobile layouts"] },
    ],
  },
  concepts: {
    label: "UI Concepts",
    title: "The product is the hero image",
    body: "Abstract illustration would have made Circle look like every other marketing tool. Instead, the pages lead with the interface itself: contact growth, open rate, click rate and conversion in one calm overview. A visitor can judge how the product works before reading a word of feature copy.",
    image: {
      src: c("dash"),
      alt: "Circle dashboard overview with contact growth, open rate, click rate, conversion rate and account usage",
    },
  },
  sections: [
    {
      label: "Channels",
      title: "Create once, answer everywhere",
      body: "The campaign editor and the shared inbox are the two halves of a customer conversation: reaching out and replying. Showing them in the same visual language tells visitors these are one product, not a bundle of acquisitions.",
      images: [
        { src: c("editor"), alt: "Circle drag-and-drop email editor with an elements panel, layout options and a live email preview" },
        { src: c("inbox"), alt: "Circle shared inbox conversation with an AI summary of the customer issue and an AI auto-reply toggle" },
      ],
    },
    {
      label: "Automation and AI",
      title: "Make the invisible work visible",
      body: "Automation and AI are the hardest features to picture. A branching journey makes the logic readable at a glance, and suggested prompts show what to ask the agent, so an empty text box never becomes the first impression.",
      images: [
        { src: c("automation"), alt: "Circle automation journey branching from one trigger into push, email and SMS paths with waits and follow-ups" },
        { src: c("agent"), alt: "Circle AI assistant with suggested prompts for generating a workflow, a marketing email and an SMS campaign" },
      ],
    },
    {
      label: "Capture and Control",
      title: "Show the unglamorous parts too",
      body: "Buyers also evaluate the less exciting questions: how do leads get in, and who can touch what? A form template library and a plain roles table answer both directly, which matters to the person who has to approve the purchase.",
      images: [
        { src: c("forms"), alt: "Circle form template library with cards for lead capture, feedback, newsletter signup and order support" },
        { src: c("access"), alt: "Circle roles and permissions table listing admin, accountant and customer support roles" },
      ],
    },
    {
      label: "Reporting",
      title: "Proof lives in the product",
      body: "Transactional and analytics views share one card grammar: a label, a large figure, a trend line. Once a visitor has learned to read one report, they can read them all. The figures shown are sample interface data.",
      images: [
        { src: c("transactional"), alt: "Circle transactional messaging overview with sample totals for messages sent, delivered and failed" },
        { src: c("analytics"), alt: "Circle customer satisfaction report with sample satisfaction, net promoter and response rate cards" },
      ],
    },
    {
      label: "Pricing",
      title: "A page for the decision",
      body: "Pricing has its own destination, so every feature page can point to one answer. Four tiers make the first comparison quick, and a feature table underneath serves the buyer who needs to check the detail before committing.",
      images: [
        { src: c("pricing"), alt: "Circle pricing page with Free, Starter, Growth and Custom plan cards" },
        { src: c("compare"), alt: "Circle plan comparison table showing which features each of the four plans includes" },
      ],
    },
  ],
  statement: {
    text: "Does your product do more than your website can explain? We can help you structure the story.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "Clear, bright and quiet",
    colors: [
      { name: "Circle Blue", hex: "#004FFF", note: "Actions and emphasis" },
      { name: "Circle Green", hex: "#70AE6E", note: "Logo and positive states" },
      { name: "Ink", hex: "#1B1A1A", note: "Headlines and text" },
      { name: "Sky", hex: "#F2F9FF", note: "Page surfaces" },
    ],
    typeFamily: "Circular Std + Geist Mono",
    typeNote: "A friendly geometric sans carries the headlines and interface, while a monospaced face marks section labels and prices. The pairing keeps a dense product feeling approachable and gives it a quiet technical edge.",
    typeSpecimen: {
      src: c("type-headline"),
      alt: "AI powered Email Marketing For Businesses, set in the Circle headline style",
    },
  },
  delivered: {
    label: "What We Delivered",
    title: "Designed across the site",
    items: [
      { value: "10", label: "Desktop pages", body: "Landing, eight feature pages and pricing." },
      { value: "10", label: "Mobile layouts", body: "A designed phone version of every page." },
      { value: "8", label: "Feature pages", body: "One shared skeleton, each focused on a single job." },
      { value: "4", label: "Pricing tiers", body: "Free, Starter, Growth and Custom, with a full comparison." },
    ],
  },
};

const retrospective: Retrospective = {
  disclaimer:
    "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The Figma file: ten desktop pages and ten matching mobile layouts",
    "The structure of the eight feature pages, compared frame by frame",
    "The public website at circlehq.co",
  ],
  problem: {
    title: "Breadth can read as a feature list",
    body: "Circle covers email, SMS, push, WhatsApp, a shared inbox, automations, forms, analytics and an AI agent. Each is valuable, but together they create a communication problem. A visitor arriving with one need, such as sending campaigns or replying to customers faster, has to find it among everything else. Presented flatly, the platform becomes a long catalog and invites comparison with cheaper single-purpose tools. The site has to hold two ideas at once: this is one connected system, and it solves your specific problem.",
  },
  whyItMattered: {
    body: "For an all-in-one platform, the website is often where the consolidation argument is won or lost. If the structure feels scattered, visitors will assume the product is scattered too.",
    stakes: [
      "Visitors who cannot find their use case quickly have little reason to start a signup",
      "Each capability competes in its own search category and needs a page that can answer that intent",
      "Buyers replacing several tools need to see that the pieces belong together",
    ],
  },
  approach: {
    title: "Build a hub, then repeat a spoke",
    body: "A senior team would separate the job of explaining the platform from the job of explaining each capability, then make the second job repeatable.",
    steps: [
      { name: "Map jobs to pages", body: "Give each major customer job its own destination, so a visitor chooses by need instead of decoding a product menu." },
      { name: "Make the landing page the hub", body: "Introduce the whole platform once, then give each capability a short block that routes to its deeper page." },
      { name: "Standardize the spoke", body: "Use one three-part skeleton for all eight feature pages: hero, capability body and shared closing block." },
      { name: "Let the interface explain", body: "Use real product views as the main imagery, so claims about the product can be checked by looking at it." },
      { name: "Separate the decision", body: "Move plans and comparison to a dedicated pricing page, with a mobile layout for every page in the system." },
    ],
  },
  principles: [
    {
      name: "Hub-and-spoke architecture",
      source: "Information architecture",
      application: "The landing page holds the platform story, and each feature page goes deep on one job without having to retell it.",
    },
    {
      name: "Hick’s law",
      source: "Hick and Hyman",
      application: "Choice time grows with the number of options, so each page presents one capability and one primary next step.",
    },
    {
      name: "Consistency and standards",
      source: "Nielsen’s usability heuristics",
      application: "A repeated page skeleton means visitors learn the layout once and can compare capabilities without reorienting.",
    },
    {
      name: "Recognition over recall",
      source: "Nielsen’s usability heuristics",
      application: "Suggested AI prompts and visible journey nodes show what is possible, so nobody has to imagine it from a blank field.",
    },
  ],
  decisions: [
    {
      decision: "Reuse one skeleton across all eight feature pages",
      rationale: "A shared structure keeps a broad site coherent and makes each new capability page cheap to add and easy to scan.",
      evidence: "In the Figma file, every feature page is built from the same three stacked frames: hero, body and a closing block of the same 785 px height.",
      image: { src: c("skeleton"), alt: "Feature page body with a centered heading and a split capability card" },
    },
    {
      decision: "Use product UI as the primary imagery",
      rationale: "For a skeptical software buyer, a legible interface is stronger evidence than illustration, because it shows how the work actually gets done.",
      evidence: "Feature page heroes place a product view directly under the headline, including the dashboard, shared inbox, forms and reports.",
      image: { src: c("dash"), alt: "Circle dashboard overview with four engagement metrics" },
    },
    {
      decision: "Draw automation as a branching journey",
      rationale: "Conditional logic is abstract in prose. A node diagram explains triggers, waits and follow-ups in a single glance.",
      evidence: "The landing page automation block shows one Trigger splitting into Push, Email and SMS paths with waits and follow-ups.",
      image: { src: c("automation"), alt: "Automation journey splitting from one trigger into three channel paths" },
    },
    {
      decision: "Open the AI agent with suggested prompts",
      rationale: "An empty prompt leaves new users guessing at its limits. Concrete starters teach the scope of the agent and lower the effort of a first try.",
      evidence: "The Circle AI panel offers three starters: generate a workflow, create a marketing email and create an SMS campaign.",
      image: { src: c("agent"), alt: "Circle AI panel with three suggested prompts above a question field" },
    },
    {
      decision: "Give pricing its own page with a comparison table",
      rationale: "Separating the decision lets every feature page share one destination, and layers a quick tier choice over detailed verification.",
      evidence: "The pricing page pairs four plan cards with a twelve-row What’s Included table.",
      image: { src: c("compare"), alt: "Plan comparison table across four pricing tiers" },
    },
    {
      decision: "Design a mobile layout for every page",
      rationale: "Search and shared links often land on a phone, so a spoke page has to work there as a first impression.",
      evidence: "The file holds a dedicated 393 px mobile frame for the landing page, all eight feature pages and pricing.",
      image: { src: c("mobile"), alt: "Circle feature and pricing pages on phones" },
    },
  ],
  tradeoffs: [
    {
      chose: "Template uniformity",
      over: "A distinct design for each feature page",
      because: "Consistency makes a broad product feel unified and keeps the site maintainable. The cost is that pages can blur together, so the product view in each hero has to carry the distinction.",
    },
    {
      chose: "Feature-led page structure",
      over: "Outcome-led or industry-led pages",
      because: "Capability pages map cleanly to how buyers search and compare tools. A natural next layer would be use-case pages that connect several features to one business goal.",
    },
    {
      chose: "Showing the interface in detail",
      over: "Simplified abstract product graphics",
      because: "Real screens build credibility, but they age as the product changes and need a process for keeping them current.",
    },
  ],
  measureNext: [
    {
      metric: "Signup starts per feature page",
      why: "Shows which capabilities create intent and which pages explain themselves poorly.",
      method: "Track signup clicks by source page in product analytics, segmented by device.",
    },
    {
      metric: "Pricing click-through",
      why: "Tests whether feature pages move visitors from interest toward a decision.",
      method: "Compare the share of each page’s sessions that continue to the pricing page.",
    },
    {
      metric: "Organic entrances per page",
      why: "Checks the core bet that each spoke can capture its own search intent.",
      method: "Review landing-page and query data in Google Search Console over time.",
    },
    {
      metric: "Hub-to-spoke navigation",
      why: "Reveals whether the landing page routes people to the capability they came for.",
      method: "Measure clicks on each Learn more link and on the Features menu.",
    },
  ],
};

const circle: Project = {
  slug: "circle",
  kind: "website",
  client: "Circle",
  title: "A Messaging Platform, One Job at a Time",
  category: "Website Design",
  role: "UI/UX design",
  liveUrl: "https://www.circlehq.co/",
  image: c("hero"),
  cover: {
    src: c("cover"),
    alt: "Circle dashboard overview and AI prompt suggestions on a deep blue background",
    tone: "dark",
    glow: "#004fff",
  },
  stats: [
    { value: "10", label: "Desktop pages" },
    { value: "10", label: "Mobile layouts" },
    { value: "8", label: "Feature pages" },
    { value: "4", label: "Pricing tiers" },
  ],
  summary: "A hub-and-spoke website that makes a broad customer messaging platform easy to understand, one job at a time.",
  meta: [
    { label: "Client", value: "Circle" },
    { label: "Industry", value: "Marketing Software" },
    { label: "Role", value: "UI/UX Design" },
    { label: "Live site", value: "circlehq.co", href: "https://www.circlehq.co/" },
  ],
  ...legacyBlank(c("hero")),
  website: circleCase,
  retrospective,
};

export default circle;
