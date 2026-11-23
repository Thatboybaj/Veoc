import { media } from "../site";
import { legacyBlank } from "./stub";
import type { Project, Retrospective, WebsiteCase } from "./types";

const p = (file: string) => media(`cases/tatizo-pitch-deck/${file}.webp`);

const img = {
  overview: { src: p("overview"), alt: "Angled grid of Tatizo Green Line pitch deck slides in deep green and white" },
  challenge: { src: p("challenge"), alt: "Slide titled The Green Line Project Challenge listing recurring execution risks beside a train" },
  tools: { src: p("tools"), alt: "Slide explaining why traditional project tools fall short, with four failure points" },
  intro: { src: p("intro"), alt: "Slide introducing Tatizo as the single source of truth for five stakeholder groups" },
  workflow: { src: p("workflow"), alt: "Slide showing how Tatizo supports the project lifecycle from planning to evaluation" },
  experience: { src: p("experience-clean"), alt: "Slide presenting tailored Tatizo views for executives, project managers, field teams and stakeholders" },
  detail: { src: p("experience-detail-clean"), alt: "Four product preview cards, each matched to a different audience" },
  finance: { src: p("finance"), alt: "Slide on financial oversight covering budget control and role-based access" },
  type: { src: p("type"), alt: "The Green Line Project Challenge headline in the deck’s light, tightly set type" },
};

const deckCase: WebsiteCase = {
  accent: "#075E54",
  tint: "#E6EFEE",
  deep: "#023127",
  logo: { src: p("logo"), width: 800, height: 183 },
  url: "",
  tagline: "Turning a complex software proposal into a case decision-makers can follow",
  heroImage: img.overview,
  about: {
    label: "About Project",
    body: "A client-facing pitch deck proposing Tatizo as the central system for the Green Line Project, a large infrastructure initiative involving several agencies and public funding. The work covered both the visual design and the written argument.",
  },
  showcase: [img.intro, img.detail],
  challenge: {
    label: "Challenges & Solutions",
    problem: "Infrastructure programs bring together leaders, contractors, finance teams, regulators and outside stakeholders, each with different concerns. An ERP pitch can easily become a feature list that none of them feels was written for them, while the real issue is accountability across a long and expensive delivery.",
    solution: "The deck starts with the project’s own risks instead of the product. It shows why familiar tools fall short, positions Tatizo as a single source of truth, follows the project lifecycle, then answers the specific questions of each audience, finishing with financial oversight and control.",
  },
  process: {
    label: "Process",
    title: "How a senior team would shape it",
    body: "A persuasive deck is an argument first. Each stage settles what the room needs to believe before a slide is designed.",
    stages: [
      { name: "Audience", items: ["Decision-maker map", "Stakeholder concerns", "Objection list"] },
      { name: "Narrative", items: ["Problem framing", "Argument sequence", "One idea per slide"] },
      { name: "Design", items: ["Editorial grid", "Product previews", "Site photography"] },
      { name: "Delivery", items: ["Copy refinement", "Presenter flow", "Shareable export"] },
    ],
  },
  concepts: {
    label: "Audience Design",
    title: "One platform, four ways of seeing it",
    body: "Executives, project managers, field teams and stakeholders do not need the same proof. This slide pairs each group with the interface built for its work, so the product feels specific to everyone in the room.",
    image: img.experience,
  },
  sections: [
    {
      label: "The Case for Change",
      title: "Name the risk before offering the fix",
      body: "The opening slides describe fragmented communication, delayed approvals and late issue detection in the language of the project. Only then does the deck explain why spreadsheets, email threads and generic project tools cannot carry that load.",
      images: [img.challenge, img.tools],
    },
    {
      label: "The Proposal",
      title: "From lifecycle to financial control",
      body: "The solution follows the order a project actually runs, from scoping through evaluation. It closes on budget control and role-based access, the concerns most likely to decide a publicly funded program.",
      images: [img.workflow, img.finance],
    },
  ],
  statement: {
    text: "Have a strong product that is hard to explain? We can turn it into a story buyers can act on.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Visual Language",
    title: "Institutional, with a human presence",
    colors: [
      { name: "Tatizo Deep", hex: "#023127", note: "Slide grounds" },
      { name: "Tatizo Green", hex: "#075E54", note: "Brand emphasis" },
      { name: "Soft Green", hex: "#E6EFEE", note: "Quiet surfaces" },
      { name: "White", hex: "#FFFFFF", note: "Reading slides" },
    ],
    typeFamily: "Light grotesk headlines",
    typeNote: "Large, light, tightly set headlines give each slide one clear statement, while ruled grids keep supporting points orderly and formal.",
    typeSpecimen: img.type,
  },
  delivered: {
    label: "In the Deck",
    title: "What the argument covers",
    items: [
      { value: "5", label: "Execution risks", body: "The recurring problems the proposal sets out to address." },
      { value: "5", label: "Stakeholder groups", body: "Connected through one source of truth." },
      { value: "5", label: "Lifecycle stages", body: "From planning and scoping to post-project evaluation." },
      { value: "4", label: "Audience views", body: "Executives, managers, field teams and stakeholders." },
    ],
  },
  disclaimer: "This deck was a proposal. Its statements describe what Tatizo set out to offer the Green Line Project and are not reported project results.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior team would apply to this brief, read from the finished deck. It does not report research findings, the outcome of the pitch or measured results.",
  basis: [
    "The finished Green Line pitch deck and its slide order",
    "The stated project context of multi-agency delivery and public funding",
    "The Tatizo product views shown inside the deck",
  ],
  problem: {
    title: "Selling clarity to a room with competing priorities",
    body: "A large public infrastructure project is judged by many people at once. Finance wants control, delivery teams want fewer bottlenecks, leaders want visibility and regulators want a record. Tatizo’s breadth is an advantage, but breadth is difficult to pitch: listing every module would bury the reason to act. The deck had to translate an enterprise platform into one credible argument about accountability, giving each decision-maker a reason to support it without losing the thread of a single story.",
  },
  whyItMattered: {
    body: "Enterprise software for public projects is rarely approved by one person. A pitch has to survive being forwarded, questioned and reviewed when the presenter is no longer in the room.",
    stakes: [
      "Each stakeholder needs to find their own concern in the story",
      "Public funding raises the bar for credibility and restraint",
      "A feature-led pitch would make a strategic choice look like a software purchase",
    ],
  },
  approach: {
    title: "Build the argument, then design the evidence",
    body: "A senior team would write the logic of the deck as a sequence of beliefs and give every slide one job in moving the audience forward.",
    steps: [
      { name: "Map the room", body: "List who decides, who influences and what each could object to." },
      { name: "Lead with their risk", body: "Open on the project’s problems so the product arrives as an answer." },
      { name: "Follow the lifecycle", body: "Explain the platform in the order the project will experience it." },
      { name: "Tailor the proof", body: "Show each audience the interface that matches its responsibilities." },
      { name: "Close on control", body: "End with the financial and access safeguards that reduce perceived risk." },
    ],
  },
  principles: [
    { name: "Problem before solution", application: "The challenge and tool gaps come before Tatizo is introduced." },
    { name: "Signal over noise", source: "Edward Tufte", application: "Slides favor a single headline and short supporting points over dense paragraphs." },
    { name: "Chunking", source: "George Miller", application: "Risks, stakeholders and lifecycle stages are grouped into small, memorable sets." },
    { name: "Audience segmentation", application: "One slide shows four tailored product views so each group sees its own use." },
  ],
  decisions: [
    {
      decision: "Open with the Green Line’s challenge",
      rationale: "Starting from the client’s situation earns attention before asking for belief in a product.",
      evidence: "The first content slide lists execution risks and does not mention Tatizo’s features.",
      image: img.challenge,
    },
    {
      decision: "Define the competition as the status quo",
      rationale: "Most buyers compare a new system with what they already use, including doing nothing.",
      evidence: "A dedicated slide contrasts the proposal with spreadsheets, email threads and generic tools.",
      image: img.tools,
    },
    {
      decision: "Show the product by audience",
      rationale: "Role-specific proof is more persuasive to a committee than one general dashboard.",
      evidence: "Four preview cards are labeled for executives, project managers, field teams and stakeholders.",
      image: img.detail,
    },
    {
      decision: "Give finance its own chapter",
      rationale: "On publicly funded work, financial control is often the deciding concern.",
      evidence: "The financial slide focuses on budget planning, oversight and role-based access.",
      image: img.finance,
    },
    {
      decision: "Acknowledge local languages in the headings",
      rationale: "Small cultural signals show that a proposal was prepared for this context specifically.",
      evidence: "Several slides pair their English title with a secondary line in a Nigerian language.",
      image: img.workflow,
    },
  ],
  tradeoffs: [
    {
      chose: "A focused story",
      over: "Complete product coverage",
      because: "It keeps the argument memorable, leaving detailed module questions for a follow-up demonstration.",
    },
    {
      chose: "Real-world site imagery",
      over: "Only product screenshots",
      because: "It grounds software in the physical project, though the visuals must stay secondary to the evidence.",
    },
    {
      chose: "A formal, ruled layout",
      over: "An expressive startup style",
      because: "It suits institutional buyers, at the cost of some visual surprise.",
    },
  ],
  measureNext: [
    { metric: "Meeting progression", why: "Shows whether the deck earns a next step.", method: "Track pitches that advance to a demo or technical review." },
    { metric: "Slide attention", why: "Reveals where a forwarded deck holds or loses readers.", method: "Share through a viewer that reports time per slide." },
    { metric: "Objections raised", why: "Tests whether the narrative answers the room’s real concerns.", method: "Log questions by stakeholder after each presentation." },
    { metric: "Internal forwarding", why: "Indicates whether champions use the deck to build support.", method: "Count unique viewers per shared link." },
  ],
};

const tatizoPitchDeck: Project = {
  slug: "tatizo-pitch-deck",
  kind: "website",
  client: "Tatizo",
  title: "The Green Line Pitch Deck",
  category: "Pitch Deck Design",
  image: p("cover"),
  coverShowsBrand: true,
  stats: [
    { value: "5", label: "Execution risks" },
    { value: "5", label: "Stakeholder groups" },
    { value: "5", label: "Lifecycle stages" },
    { value: "4", label: "Audience views" },
  ],
  summary: "A custom proposal deck positioning Tatizo as the system of record for a large, multi-agency infrastructure project.",
  role: "Pitch deck design and copy",
  meta: [
    { label: "Client", value: "Tatizo" },
    { label: "Industry", value: "Public Infrastructure" },
    { label: "Role", value: "Deck design and copy" },
    { label: "Format", value: "Client-facing pitch" },
  ],
  ...legacyBlank(p("overview")),
  website: deckCase,
  retrospective,
  cover: {
    src: p("cover"),
    alt: "Angled grid of Tatizo Green Line pitch deck slides",
    tone: "dark",
    glow: "#075e54",
  },
};

export default tatizoPitchDeck;
