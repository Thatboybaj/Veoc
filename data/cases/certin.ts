import { media } from "../site";
import { legacyBlank } from "./stub";
import type { CaseImage, Project, Retrospective, WebsiteCase } from "./types";

const c = (file: string) => media(`cases/certin/${file}.webp`);

const img = {
  hero: { src: c("hero"), alt: "Certin dark landing hero: Prevent costly logistics failures before they happen, beside stacked incident cards and an isometric line drawing of trucks and containers" },
  signal: { src: c("signal"), alt: "From Signal to Action section: five capability lines beside an isometric map linking data sources, an intelligence engine and outgoing actions" },
  mobile: { src: c("mobile"), alt: "Three phone views of the Certin site: the system steps, the hero with incident cards, and the 3:47 AM timeline above the voice assistant" },
  timeline: { src: c("timeline"), alt: "It’s 3:47 AM. Watch Certin Work: a horizontal timeline following a missing consignment minute by minute" },
  steps: { src: c("steps"), alt: "The System That Runs Your Systems: four stacked steps with Connect active, beside a diagram of a TMS feeding Certin and three data sources with live status badges" },
  integrations: { src: c("integrations"), alt: "Connect Your Systems. Act As One: a row of carrier and software logos passing through the Certin mark" },
  orb: { src: c("orb"), alt: "Talk to Your Operations: an iridescent orb behind a Talk to Clara input with a microphone button, on black" },
  exceptions: { src: c("exceptions"), alt: "Every Exception Detected. Prioritized. Resolved: five capability tabs above a list of exceptions ranked critical, medium and low" },
  faq: { src: c("faq"), alt: "Before You Try Certin: five collapsed questions on use cases, speed, data security, setup and how Certin differs from dashboards" },
  contact: { src: c("contact"), alt: "Talk to our team page with an empty Get Started with Certin form" },
  lightHero: { src: c("light-hero"), alt: "Light theme of the Certin hero, with the same layout and incident cards on white" },
  lightOrb: { src: c("light-orb"), alt: "Light theme of the Talk to Your Operations section, with a pale iridescent orb and Talk to Clara input" },
  closing: { src: c("closing"), alt: "Closing call to action: See Exactly Where Your Operations Lose Revenue, above an isometric network of routes meeting at the Certin platform" },
} satisfies Record<string, CaseImage>;

const certinCase: WebsiteCase = {
  accent: "#5b4fc4",
  tint: "#f0eefb",
  deep: "#0b0a14",
  logo: { src: media("cases/certin/certin-logo.png"), width: 696, height: 168 },
  url: "https://www.getcertin.ai/",
  tagline: "Making operational AI read as action, not another dashboard",
  heroImage: img.hero,
  about: {
    label: "About Project",
    body: "Certin connects the systems logistics teams already run, from TMS and WMS to GPS, email and WhatsApp, then detects risks and coordinates the response. The website had to explain a layer that has no screen of its own to operations leaders who have seen plenty of software promise control.",
  },
  showcase: [img.signal, img.mobile],
  challenge: {
    label: "Challenges & Solutions",
    problem: "“AI for operations” is easy to dismiss as one more dashboard. Certin’s value lives between systems and often overnight, so a feature list would hide it. The audience is practical, short on time and protective of the tools that already keep freight moving.",
    solution: "The page sells a behaviour instead of a toolset. It opens on the outcome, explains the mechanism in four steps, then plays out a single incident minute by minute. Integrations, exception handling and direct answers follow, so each likely objection meets a response before the final call to action.",
  },
  process: {
    label: "Process",
    title: "How the page is structured",
    body: "Each stage answers the next question a sceptical operations lead is likely to ask.",
    stages: [
      { name: "Outcome", items: ["Hero promise", "Live incident cards", "Primary action"] },
      { name: "Mechanism", items: ["Connect", "Monitor", "Predict", "Act"] },
      { name: "Proof by story", items: ["3:47 AM timeline", "Voice entry point", "Signal to action map"] },
      { name: "Reassurance", items: ["Integrations", "Exception tabs", "FAQ", "Contact"] },
    ],
  },
  concepts: {
    label: "UI Concept",
    title: "One incident, told minute by minute",
    body: "The centrepiece replaces claims with a scene. A consignment goes missing at 3:47 AM, and a timeline follows detection, cross-checking, rerouting and client updates in order. A visitor can picture their own worst night and see where the product steps in.",
    image: img.timeline,
  },
  sections: [
    {
      label: "Mechanism",
      title: "We don’t replace your systems",
      body: "The biggest barrier to adopting a new operations layer is the fear of ripping something out. The steps section and integration row answer it visually: familiar tools stay in place, and Certin sits between them.",
      images: [img.steps, img.integrations],
    },
    {
      label: "Interaction",
      title: "Operations you can talk to",
      body: "Clara gives the abstract idea of an intelligence layer a face and a first action. Beneath it, tabbed exception views show the working product: ranked issues, clear severity and an acknowledgement on every card.",
      images: [img.orb, img.exceptions],
    },
    {
      label: "Objections",
      title: "Answer the doubts, then ask",
      body: "Five questions cover what a buyer must clear internally: use cases, time to value, data handling, setup and the difference from dashboards. The contact page stays short and focused so that momentum carries through.",
      images: [img.faq, img.contact],
    },
    {
      label: "Theming",
      title: "Built for the control room and the boardroom",
      body: "Dark suits the overnight story and the people who work it. A full light theme keeps the same structure for daytime reading, shared screens and the wider group of colleagues involved in a purchase.",
      images: [img.lightHero, img.lightOrb],
    },
  ],
  statement: {
    text: "Is your product harder to explain than it is to use? We can help your website show it working.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "Quiet surface, clear signals",
    colors: [
      { name: "Certin Violet", hex: "#9186E0", note: "Emphasis in headlines" },
      { name: "Black", hex: "#000000", note: "Primary canvas" },
      { name: "White", hex: "#FFFFFF", note: "Text and main actions" },
      { name: "Signal Amber", hex: "#FFC800", note: "Active states and warnings" },
    ],
    typeFamily: "Clash Grotesk + Plus Jakarta Sans",
    typeNote: "A tight, confident grotesk carries the headlines while Plus Jakarta Sans keeps dense operational detail readable. Violet is reserved for the words that matter, and saturated colour appears mainly where the interface reports a status.",
    typeSpecimen: { src: c("type"), alt: "Prevent costly logistics failures before they happen, set in the Certin headline style with violet emphasis" },
  },
  delivered: {
    label: "What We Delivered",
    title: "Inside the design",
    items: [
      { value: "4", label: "Mechanism steps", body: "Connect, monitor, predict and act." },
      { value: "7", label: "Timeline moments", body: "One incident, from detection to delivery." },
      { value: "5", label: "Exception views", body: "A tabbed tour of the working product." },
      { value: "2", label: "Full themes", body: "Dark and light, with a mobile layout." },
    ],
  },
  disclaimer: "Screens are from the Figma design file, so wording may differ from the live site. Scenario details and figures inside the screens are Certin’s own product copy.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The Certin Figma file: dark and light landing pages, the mobile layout and the contact page",
    "The public copy and section order on getcertin.ai",
    "The product states drawn into the page, such as incident cards, sync badges and exception lists",
  ],
  problem: {
    title: "A category problem disguised as a design brief",
    body: "Operational AI is easy to misfile. To a logistics buyer who already runs a TMS, a WMS, an ERP and several carrier portals, another platform sounds like another screen to watch during a shift that is already full. Certin’s value sits in what happens between those systems: noticing a broken signal, checking it against other sources and coordinating the response. That behaviour is invisible in a feature list. The site had to move Certin out of the dashboard category and make automated action believable to a sceptical operations lead, without asking them to replace anything they already trust.",
  },
  whyItMattered: {
    body: "When a buyer files a product in the wrong category, they compare it on the wrong criteria. Read as a dashboard, Certin competes with tools the team already owns. Read as a layer that acts, it answers a different question: who is watching when nobody is?",
    stakes: [
      "A mistaken first impression can end the evaluation before the mechanism is ever read",
      "Automated action asks for more trust than reporting does, so vague claims carry a higher cost",
      "Purchases of this kind involve operations, IT and finance, and each needs a different reassurance",
    ],
  },
  approach: {
    title: "Show the job being done, in the order doubt arises",
    body: "A senior team would treat the page as one argument. Each section earns the right to make the next claim, and the most persuasive material is a demonstration rather than a description.",
    steps: [
      { name: "Lead with the outcome", body: "State the job the buyer is hiring for, preventing failures before they cost money, and show it immediately through incident cards instead of an abstract illustration." },
      { name: "Explain the mechanism", body: "Reduce a complex system to four verbs: connect, monitor, predict, act. A simple model gives the visitor language to repeat to colleagues." },
      { name: "Demonstrate with one story", body: "Walk through a single overnight incident in timestamps. Concrete sequence does the work that adjectives cannot." },
      { name: "Offer a direct way in", body: "Present Clara as a conversational entry point, so the product feels usable before any sales conversation." },
      { name: "Close the objections", body: "Follow with integrations, exception handling and an FAQ on security and setup, then repeat the single primary action." },
    ],
  },
  principles: [
    { name: "Jobs to be done", source: "Christensen, Ulwick", application: "Copy describes the progress an operations lead wants, fewer surprises and earlier action, rather than listing modules." },
    { name: "Category contrast", source: "Positioning theory, Ries and Trout", application: "Lines such as “Not a Chatbot” and the FAQ on dashboards define Certin by what it is not, which corrects the likely first assumption." },
    { name: "Show, don’t tell", application: "The timeline and product cards let visitors watch the behaviour and draw the conclusion themselves." },
    { name: "Progressive disclosure", source: "Nielsen Norman Group", application: "Stepped states, tabs and accordions keep a dense story scannable, with detail available on demand." },
  ],
  decisions: [
    {
      decision: "Make a 3:47 AM incident the centrepiece",
      rationale: "Overnight failure is a specific, familiar fear for this audience. A timestamped story turns “continuous monitoring” into something a reader can picture.",
      evidence: "The “It’s 3:47 AM” section steps through a missing consignment across timed stages on a single horizontal line.",
      image: img.timeline,
    },
    {
      decision: "Say “we don’t replace your systems” early",
      rationale: "Switching cost is a likely deal-breaker in logistics. Removing it early lets the reader keep evaluating without defending their current stack.",
      evidence: "It is the first of the four steps, paired with a diagram of a TMS and other sources connected through the Certin mark.",
      image: img.steps,
    },
    {
      decision: "Draw product states into the marketing page",
      rationale: "Severity labels and sync badges imply a real, working system and teach the interface before a demo.",
      evidence: "The hero cards carry Critical and Resolved tags, and the exception list ranks issues as critical, medium and low.",
      image: img.exceptions,
    },
    {
      decision: "Keep one primary action throughout",
      rationale: "A long narrative page needs a constant, predictable next step. A single repeated button avoids splitting attention at the moment of intent.",
      evidence: "The same white button recurs in the header, hero, steps section and closing panel: Start 7-Day Trial in Figma, Book Demo on the live site.",
      image: img.closing,
    },
    {
      decision: "Design a complete light theme",
      rationale: "A dark interface suits the story, but long reading and shared screens often favour light. A second theme removes that barrier without a second layout.",
      evidence: "The Figma file holds a full light landing page with matching structure, and the header includes a theme toggle.",
      image: img.lightHero,
    },
  ],
  tradeoffs: [
    {
      chose: "A dense, narrative page",
      over: "A short, highly scannable one",
      because: "An unfamiliar category needs explanation before it can convert. Strong headings, tabs and accordions keep the length manageable for people who skim.",
    },
    {
      chose: "A dark default theme",
      over: "A conventional light SaaS page",
      because: "Dark sets Certin apart and fits the overnight story. The cost to readability is offset by high-contrast type and the light variant.",
    },
    {
      chose: "A specific logistics scenario",
      over: "A generic story for any industry",
      because: "Specificity builds credibility with the core buyer, even though it may speak less directly to adjacent industrial teams.",
    },
  ],
  measureNext: [
    { metric: "Demo request rate", why: "The clearest signal that the page moved a qualified visitor to act.", method: "Track primary button clicks and completed forms, segmented by entry page and device." },
    { metric: "Scroll reach to the timeline", why: "The argument depends on visitors reaching the incident story.", method: "Fire a scroll-depth event when the section enters view, then compare conversion for those who reach it and those who do not." },
    { metric: "FAQ opens by question", why: "Shows which objections remain unresolved by the page above.", method: "Log each accordion open and move frequently opened answers higher in the narrative." },
    { metric: "Talk to Clara engagement", why: "Tests whether a conversational entry point earns attention or distracts from the main action.", method: "Compare assistant starts and subsequent demo requests against visitors who never open it." },
    { metric: "Theme selection", why: "Indicates whether the light variant serves a real reading preference.", method: "Record toggle use and compare time on page across themes." },
  ],
};

const certin: Project = {
  slug: "certin",
  kind: "website",
  client: "Certin",
  title: "Operational AI, Shown at Work",
  category: "Website Design",
  image: img.hero.src,
  cover: {
    src: c("cover"),
    alt: "Certin landing page on desktop and phone, on a deep violet background",
    tone: "dark",
    glow: "#9186e0",
  },
  coverShowsBrand: true,
  stats: [
    { value: "4", label: "Mechanism steps" },
    { value: "7", label: "Timeline moments" },
    { value: "5", label: "Exception views" },
    { value: "2", label: "Full themes" },
  ],
  summary: "A marketing website that moves operational AI out of the dashboard category by showing it at work.",
  role: "UI/UX design",
  liveUrl: "https://www.getcertin.ai/",
  meta: [
    { label: "Client", value: "Certin" },
    { label: "Industry", value: "Logistics AI" },
    { label: "Role", value: "UI/UX design" },
    { label: "Live site", value: "getcertin.ai", href: "https://www.getcertin.ai/" },
  ],
  ...legacyBlank(img.hero.src),
  website: certinCase,
  retrospective,
};

export default certin;
