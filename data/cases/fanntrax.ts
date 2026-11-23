import { media } from "../site";
import { legacyBlank } from "./stub";
import type { Project, Retrospective, WebsiteCase } from "./types";

const p = (file: string) => media(`cases/fanntrax/${file}.webp`);

const fanntraxCase: WebsiteCase = {
  // The live brand violet is #A464F2. This deeper step keeps accent text at 4.5:1 on light surfaces.
  accent: "#7b3fd4",
  tint: "#f3ecfe",
  deep: "#090e1a",
  logo: { src: media("cases/fanntrax/logo.png"), width: 688, height: 100 },
  url: "https://fanntrax.com/",
  tagline: "Making bulk token operations legible before anyone connects a wallet",
  heroImage: {
    src: p("hero"),
    alt: "Fanntrax dashboard with portfolio, active distribution, total distributed and wallet summary cards",
  },
  about: {
    label: "About Project",
    body: "Fanntrax is a web and mobile platform for sending tokens from one source to many wallets. The company positions it for airdrops, team allocations, token events and market operations, with wallet generation, timing and amount controls, and progress tracking in one workspace. The website has to explain a technical operation quickly to people about to connect a wallet.",
  },
  showcase: [
    { src: p("use-cases"), alt: "Fanntrax use cases: airdrops, team allocations, token events and market making" },
    { src: p("mobile"), alt: "Three Fanntrax phone layouts showing use cases, the free pricing plan and the mobile app section" },
  ],
  challenge: {
    label: "Challenges & Solutions",
    problem: "Bulk token distribution is an abstract, high-stakes job. One operation can touch many wallets and several networks, and a mistake on chain is hard to undo. Visitors need to understand what the product does, what they stay in charge of and what it costs before they will connect a wallet, yet the underlying mechanics are dense and full of specialist terms.",
    solution: "The page turns the operation into a visible sequence. A product dashboard sits directly under the headline, use cases let visitors find their own job, a bento grid groups the capabilities, and three steps reduce the workflow to connect, generate and distribute. Pricing then maps limits to scale, so the decision to upgrade reads as a question of volume.",
  },
  process: {
    label: "Process",
    title: "How a senior team would shape it",
    body: "Each stage answers one question: what does a careful operator need to see before trusting a tool with a live distribution?",
    stages: [
      { name: "Discovery", items: ["Operator jobs", "Category review", "Risk and objection map"] },
      { name: "Structure", items: ["Use case routing", "Capability grouping", "Three-step model"] },
      { name: "Web Design", items: ["Product-led hero", "Bento feature grid", "Dark interface system"] },
      { name: "Conversion", items: ["Tiered pricing", "FAQ", "App download path"] },
    ],
  },
  concepts: {
    label: "UI Concepts",
    title: "Show the control room first",
    body: "Token tools are easy to describe and hard to picture. Placing the working dashboard in the first view answers the visitor’s real question: what will I be looking at while this runs? Portfolio value, holdings, source wallet and recent activity make the product concrete before any feature is named.",
    image: { src: p("activity"), alt: "Fanntrax dashboard detail with portfolio chart, token holdings, source wallet and recent activity" },
  },
  sections: [
    {
      label: "Workflow",
      title: "A complex job in three moves",
      body: "Connect, generate, distribute. Each step pairs one plain instruction with the interface it refers to, so a visitor rehearses the workflow while reading about it. Counts for running and paused jobs show that a distribution stays observable once it starts.",
      images: [
        { src: p("step-generate"), alt: "Step two: the Generate Wallet panel with standard, batch and import options" },
        { src: p("step-distribute"), alt: "Step three: an Active Distributions card showing running and paused jobs" },
      ],
    },
    {
      label: "Decision",
      title: "From capability to commitment",
      body: "A bento grid gives each capability its own small demonstration instead of a long list. Pricing carries that structure forward, with wallet limits, networks and controls compared across three plans so teams can size the product to the job in front of them.",
      images: [
        { src: p("features"), alt: "Fanntrax feature grid covering security, wallets, networks, controls, speed, history and tracking" },
        { src: p("pricing"), alt: "Fanntrax Free, Premium and Enterprise pricing plans compared side by side" },
      ],
    },
  ],
  statement: {
    text: "Is your product harder to understand than it is to use? We can show you where the page loses people.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "A control room in violet",
    colors: [
      { name: "Fanntrax Violet", hex: "#A464F2", note: "Actions and emphasis" },
      { name: "Midnight", hex: "#090E1A", note: "Page ground" },
      { name: "Panel Navy", hex: "#161E32", note: "Cards and surfaces" },
      { name: "Zinc", hex: "#A1A1AA", note: "Supporting text" },
    ],
    typeFamily: "Clash Grotesk",
    typeNote: "A wide, heavy grotesk gives headlines a technical confidence, while the same family at lighter weights keeps dense product detail readable on a dark ground.",
    typeSpecimen: { src: p("type-headline"), alt: "Get Started with Fanntrax in 3-Simple Steps, set in the Fanntrax headline style" },
  },
  delivered: {
    label: "On the Live Site",
    title: "What the page organizes",
    items: [
      { value: "4", label: "Use cases", body: "Airdrops, team allocations, token events and market making." },
      { value: "7", label: "Capability areas", body: "Grouped into one bento grid, each with its own visual." },
      { value: "3", label: "Workflow steps", body: "Connect, generate and distribute." },
      { value: "3", label: "Pricing tiers", body: "Free, Premium and Enterprise." },
    ],
  },
  disclaimer: "Product descriptions reflect Fanntrax’s own published statements. Digital asset transactions carry risk, and nothing here is financial or legal advice.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The public Fanntrax homepage and its section order",
    "The product states shown on the page, including the dashboard, wallet generation panel and active distributions card",
    "The plan limits and capabilities published on the pricing section",
  ],
  problem: {
    title: "Making a high-stakes operation easy to picture",
    body: "Sending tokens to many wallets is a routine job for crypto teams, but it is unforgiving. A single run can span many addresses, and on-chain mistakes are difficult to reverse. The audience ranges from community managers planning an airdrop to technical operators running repeated jobs. The website had to make an abstract process concrete, help each visitor recognise their own use case, and give enough clarity about workflow, limits and cost to justify the most sensitive first action on the page: connecting a wallet.",
  },
  whyItMattered: {
    body: "For a tool that acts on digital assets, comprehension is a precondition for trust. If visitors cannot picture what will happen after they connect, the safest decision is to leave.",
    stakes: [
      "Wallet connection is a high-trust request that must be earned before it is made",
      "A single undifferentiated pitch would blur very different jobs, from airdrops to team allocations",
      "Unclear plan limits would surface as friction in the middle of a live operation",
    ],
  },
  approach: {
    title: "Lead with the workspace, then reduce the work",
    body: "A senior team would treat the page as a guided rehearsal: show the environment, confirm the visitor’s job, then walk through the operation in the order it happens.",
    steps: [
      { name: "Show the workspace", body: "Put the product dashboard under the headline so the product is visible before it is explained." },
      { name: "Route by job", body: "Name four use cases early so each visitor can confirm the product applies to them." },
      { name: "Group the capabilities", body: "Use a bento grid to turn a long feature list into distinct, scannable ideas." },
      { name: "Compress the workflow", body: "Reduce the operation to three steps, each paired with the interface it describes." },
      { name: "Tie price to scale", body: "Compare wallets, networks and controls by plan so upgrading follows from volume." },
    ],
  },
  principles: [
    { name: "Recognition over recall", source: "Nielsen’s heuristics", application: "Interface panels sit beside each step, so visitors recognise the workflow instead of imagining it." },
    { name: "Visibility of system status", source: "Nielsen’s heuristics", application: "Running, paused and completed counts show that a long job remains observable." },
    { name: "Chunking", source: "George Miller", application: "Seven capabilities and three steps break a dense subject into units that are easy to hold in mind." },
    { name: "Progressive disclosure", application: "The page moves from outcome to use case to mechanics to plan detail, adding depth only as intent grows." },
  ],
  decisions: [
    {
      decision: "Place the product directly under the headline",
      rationale: "An abstract operation becomes credible once visitors can see where they would manage it.",
      evidence: "The hero flows into a full dashboard with portfolio, distribution and wallet summary cards.",
      image: { src: p("hero"), alt: "Fanntrax dashboard shown beneath the homepage hero" },
    },
    {
      decision: "Reduce the workflow to three paired steps",
      rationale: "Matching each instruction to its interface lowers the perceived effort of a technical task.",
      evidence: "The How it works section pairs each step with a product panel, including wallet generation options.",
      image: { src: p("step-generate"), alt: "Generate Wallet step with standard, batch and import options" },
    },
    {
      decision: "Keep execution status in the story",
      rationale: "Operators care about what happens after launch, so progress belongs in the pitch as well as the product.",
      evidence: "The Active Distributions card reports running, paused and completed jobs.",
      image: { src: p("step-distribute"), alt: "Active Distributions card with running and paused counts" },
    },
    {
      decision: "Compare plans by operational limits",
      rationale: "Wallet counts, networks and controls are the terms in which a team sizes this kind of tool.",
      evidence: "The pricing section lists wallet limits, distribution limits and supported networks for each plan.",
      image: { src: p("pricing"), alt: "Fanntrax pricing plans compared by limits and networks" },
    },
  ],
  tradeoffs: [
    {
      chose: "A dark, interface-led visual language",
      over: "A lighter, more editorial marketing page",
      because: "It matches the environment crypto operators already work in, while demanding more care with low-contrast supporting text.",
    },
    {
      chose: "One page covering every use case",
      over: "Dedicated pages for each audience",
      because: "A single path is faster to understand at this stage, although it gives each audience less specific depth.",
    },
    {
      chose: "A simple three-step explanation",
      over: "A full technical walkthrough",
      because: "It lowers the barrier for newer operators, leaving advanced evaluators to look for detail in the FAQ and legal pages.",
    },
  ],
  measureNext: [
    { metric: "Wallet connection rate", why: "Shows whether the page earns its most sensitive request.", method: "Track connect clicks and completed connections by entry source." },
    { metric: "Section reach", why: "Reveals whether visitors get as far as the workflow and pricing.", method: "Record scroll depth to How it works, Pricing and FAQ." },
    { metric: "First distribution completion", why: "Tests whether the promised three-step model holds up in the product.", method: "Follow the funnel from connected wallet to first completed distribution." },
    { metric: "Plan upgrade trigger", why: "Indicates which limit makes the paid plan worthwhile.", method: "Log the limit reached immediately before each upgrade." },
  ],
};

const fanntrax: Project = {
  slug: "fanntrax",
  kind: "website",
  client: "Fanntrax",
  title: "Multi-Wallet Token Distribution, Made Legible",
  category: "Website Design",
  image: p("cover"),
  coverShowsBrand: true,
  stats: [
    { value: "4", label: "Use cases" },
    { value: "7", label: "Capability areas" },
    { value: "3", label: "Workflow steps" },
    { value: "3", label: "Pricing tiers" },
  ],
  summary: "A token distribution platform explained as one clear workflow, from connected wallet to tracked execution.",
  role: "Design engineering",
  liveUrl: "https://fanntrax.com/",
  meta: [
    { label: "Client", value: "Fanntrax" },
    { label: "Industry", value: "Web3 Infrastructure" },
    { label: "Role", value: "Design engineering" },
    { label: "Live site", value: "fanntrax.com", href: "https://fanntrax.com/" },
  ],
  ...legacyBlank(p("hero")),
  website: fanntraxCase,
  retrospective,
  cover: {
    src: p("cover"),
    alt: "Fanntrax dashboard with portfolio, distribution and wallet summary cards on a dark interface",
    tone: "dark",
    glow: "#a464f2",
  },
};

export default fanntrax;
