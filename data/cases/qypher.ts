import { media } from "../site";
import { legacyBlank } from "./stub";
import type { Project, Retrospective, WebsiteCase } from "./types";

const p = (file: string) => media(`cases/qypher/${file}.webp`);

const img = {
  hero: { src: p("hero"), alt: "Qypher homepage: a NIST Post-Quantum Cryptography badge above Qypher’s headline, The World’s First Quantum Resilient Password Generator, with a padlock on a dark circuit background" },
  claim: { src: p("claim"), alt: "Qypher’s hero stack: badge, headline, supporting sentence, and the Generate Password and Get Extension buttons" },
  features: { src: p("features"), alt: "Qypher features section: Security Starts Before Your Credential Exists, three feature rows and a glowing shield illustration" },
  pillars: { src: p("pillars"), alt: "Three feature rows on dark navy: Quantum Resilient Generation, Generated Locally and Maximum Entropy" },
  orbit: { src: p("orbit"), alt: "A shield inside dashed orbits, with floating labels reading Resist Threats, Quantum-safe and No data is stored" },
  faq: { src: p("faq"), alt: "Qypher FAQ accordion with the question Does QYPHER store my credentials? open and its answer visible" },
  plans: { src: p("plans"), alt: "Qypher’s Free, Quantum and Quantum Pro plans, each with a price and a plain list of what it includes and excludes" },
  mobile: { src: p("mobile"), alt: "Three phone screens of the Qypher site: hero, features and FAQ" },
  type: { src: p("type-headline"), alt: "Security Starts Before Your Credential Exists, set in bold General Sans in white on dark navy" },
};

const qypherCase: WebsiteCase = {
  accent: "#216BE8",
  tint: "#E9F0FD",
  deep: "#090E1A",
  logo: { src: media("cases/qypher/logo.png"), width: 840, height: 203 },
  url: "https://qypher.codes/",
  tagline: "Designing for the moment a security claim has to be believed",
  heroImage: img.hero,
  about: {
    label: "About Project",
    body: "Qypher is a local-first, self-custody password generator with a browser extension and a web vault. Its site describes credentials created on the device and kept only if the user chooses to save them. The page has to make that model clear in seconds to people who are rightly suspicious of anything that touches their passwords.",
  },
  showcase: [img.features, img.mobile],
  challenge: {
    label: "Challenges & Solutions",
    problem: "Qypher makes statements most visitors cannot check for themselves. Its site calls the product “The World’s First Quantum Resilient Password Generator” and carries a “NIST Post-Quantum Cryptography Level 5” badge. A security-minded reader hears those lines as questions: assessed by whom, against what, and where is the evidence? The most practical benefit, generation on the device, also has to compete with them for attention.",
    solution: "A senior team would treat every claim as a design object with a source attached. The live page already has a clear spine: one promise, three pillars, a direct FAQ and a plain plan comparison. The next layer is proof, where each claim leads to something a reader can inspect, such as a published specification, an independent review or a way to watch generation work offline.",
  },
  process: {
    label: "Process",
    title: "How a senior team would sequence it",
    body: "Each stage answers one question: what would a careful visitor need to see before trusting this product with a credential?",
    stages: [
      { name: "Audiences", items: ["Everyday account holders", "Security-minded evaluators", "Extension users"] },
      { name: "Claims", items: ["Claim inventory", "Evidence map", "Plain-language wording"] },
      { name: "Structure", items: ["Single promise", "Three pillars", "FAQ and plans"] },
      { name: "Interface", items: ["Hero illustration", "Accordion FAQ", "Responsive layouts"] },
    ],
  },
  concepts: {
    label: "UI Concept",
    title: "One promise, stated once",
    body: "The hero stacks a badge, a headline, one supporting sentence and two actions on a quiet night background. Nothing competes with the promise, which makes it memorable. It also places the whole burden of proof on what comes next, so this is where a linked source would do the most work.",
    image: img.claim,
  },
  sections: [
    {
      label: "Product Story",
      title: "Three ideas instead of a spec sheet",
      body: "Qypher reduces a technical model to three short pillars: how credentials are generated, where it happens and how unpredictable they are. The orbit illustration gives that abstract protection a shape, while the copy beside it carries the meaning.",
      images: [img.pillars, img.orbit],
    },
    {
      label: "Objections",
      title: "Answering doubt before the ask",
      body: "The FAQ takes on the question every password tool faces: where do my credentials live? The plans page continues that candor by listing limits as well as features, including what a tier cannot do. For a self-custody product, those limits are safety information.",
      images: [img.faq, img.plans],
    },
  ],
  statement: {
    text: "In security, a claim is only as strong as the proof a visitor can reach. Can yours be found?",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "A vault after dark",
    colors: [
      { name: "Qypher Blue", hex: "#216BE8", note: "Actions and logo" },
      { name: "Night", hex: "#090E1A", note: "Page and surfaces" },
      { name: "Slate", hex: "#99A1AF", note: "Supporting text" },
      { name: "Frost", hex: "#F8FAFF", note: "Highlights" },
    ],
    typeFamily: "General Sans + Clash Grotesk",
    typeNote: "General Sans carries headings and interface text with a firm, technical weight. Clash Grotesk sets the FAQ answers. On near-black navy, a single saturated blue is enough to mark every action.",
    typeSpecimen: img.type,
  },
  delivered: {
    label: "On the Live Site",
    title: "What the experience covers",
    items: [
      { value: "3", label: "Security pillars", body: "Quantum resilience, local generation and entropy, as Qypher describes them." },
      { value: "5", label: "FAQ answers", body: "Difference, method, storage, security and the extension." },
      { value: "3", label: "Pricing plans", body: "Free, Quantum and Quantum Pro, with limits listed." },
      { value: "2", label: "Hero actions", body: "Generate a password or get the browser extension." },
    ],
  },
  disclaimer: "Security, post-quantum and standards statements shown in these screens are Qypher’s own. This case study does not assess or verify them.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The live Qypher homepage and its section order",
    "The public pricing page and the limits it lists for each plan",
    "The wording of Qypher’s five FAQ answers",
    "This reading does not evaluate Qypher’s cryptography or its standards claims",
  ],
  problem: {
    title: "Earning belief for claims a visitor cannot test",
    body: "A password generator asks for unusual trust. Qypher’s site goes further, presenting itself as “The World’s First Quantum Resilient Password Generator” under a “NIST Post-Quantum Cryptography Level 5” badge. Most visitors cannot evaluate those statements, and the informed minority will look for the evidence behind them. This retrospective takes no position on whether the claims hold. Its design question is narrower: how should a security product present a strong technical claim so that a newcomer understands it, an expert can check it, and the page stays credible for both?",
  },
  whyItMattered: {
    body: "Security products are bought on trust that buyers can rarely verify directly. The way a claim is presented shapes whether it reads as evidence or as marketing, and a single unsupported line can color how everything around it is read.",
    stakes: [
      "Expert readers influence what everyone else installs, and they look for sources first",
      "A password tool asks for access to the most sensitive habit a person has online",
      "Strong language raises the cost of any gap between the promise and what can be shown",
      "Self-custody places recovery on the user, so limits must be understood before signup",
    ],
  },
  approach: {
    title: "Attach evidence to every claim",
    body: "A senior team would keep the page’s confident simplicity and build a proof layer beneath it, so each statement can be followed as far as a reader wants to go.",
    steps: [
      { name: "Inventory the claims", body: "List every security statement on the site and record what would substantiate it, who could confirm it and where that proof lives." },
      { name: "Define the terms", body: "Explain phrases such as quantum resilient, real randomness and advanced entropy in plain language, including what they do not cover." },
      { name: "Link each claim to a source", body: "Turn badges into links. A standards reference should name the exact standard, its scope and which part of the product it applies to." },
      { name: "Make local-first observable", body: "Show the strongest practical claim in action, for example a demonstration that generation still works with the network switched off." },
      { name: "Carry proof to the ask", body: "Place a short evidence line beside each signup and install action, where hesitation is highest." },
    ],
  },
  principles: [
    { name: "Costly signaling", source: "Michael Spence", application: "Evidence that is hard to fake, such as an independent review or published specification, carries more weight than any wording a company can write about itself." },
    { name: "Trust calibration", source: "Lee and See", application: "The goal is trust that matches real capability. Explaining scope and limits protects users from relying on a tool for more than it does." },
    { name: "Kerckhoffs’s principle", source: "Auguste Kerckhoffs", application: "Security readers expect a system to stay safe even when its design is public. Where the FAQ mentions proprietary algorithms, a published explanation of the design would answer their first question." },
    { name: "Progressive disclosure", source: "Nielsen Norman Group", application: "One plain sentence for newcomers can expand into method and then full documentation, so neither audience is lost." },
  ],
  decisions: [
    {
      decision: "Lead with a single category claim",
      rationale: "A clear position is memorable and sets Qypher apart from generic generators. It also raises the burden of proof, which makes the next layer of evidence the priority.",
      evidence: "The hero gives its full width to Qypher’s headline and standards badge, above two actions.",
      image: img.claim,
    },
    {
      decision: "Reduce the model to three pillars",
      rationale: "Three named ideas are easy to recall and give each later proof point an obvious home.",
      evidence: "The features section lists Quantum Resilient Generation, Generated Locally and Maximum Entropy.",
      image: img.pillars,
    },
    {
      decision: "Give invisible protection a visual form",
      rationale: "Cryptography has nothing to look at, so an illustration creates a feeling of safety. A careful team would pair it with evidence, because an image can reassure without proving.",
      evidence: "A shield sits inside animated orbits with labels such as “No data is stored”.",
      image: img.orbit,
    },
    {
      decision: "Answer the storage question directly",
      rationale: "Where credentials live is the deciding question for this category, so it deserves a short, literal answer.",
      evidence: "The third FAQ answer begins “Only on your device and only if you choose to.”",
      image: img.faq,
    },
    {
      decision: "State plan limits in plain words",
      rationale: "In a self-custody product a missing feature can mean lost access, so limits belong in the comparison, not in the small print.",
      evidence: "Plan lists include lines such as “Vault recovery not available” and “Can’t import passwords”.",
      image: img.plans,
    },
  ],
  tradeoffs: [
    {
      chose: "A bold category headline",
      over: "A plain description of on-device generation",
      because: "It is more distinctive, on the condition that the page can back it up for readers who go looking.",
    },
    {
      chose: "An immersive, cinematic dark interface",
      over: "A sober, documentation-style layout",
      because: "It signals a premium security product quickly, though expert readers often trust plainer pages, so the proof layer should feel more like documentation.",
    },
    {
      chose: "Short, accessible FAQ answers",
      over: "Full technical depth on the page",
      because: "Brevity serves first-time visitors. Linked technical material would serve evaluators without lengthening the page.",
    },
  ],
  measureNext: [
    { metric: "Evidence engagement", why: "Shows whether visitors look for proof and whether they find it.", method: "Track clicks on badges, source links and technical pages, then compare signup among those who opened them." },
    { metric: "Claim comprehension", why: "Tests whether people understand what the product does and does not protect against.", method: "Run a short unmoderated test asking participants to explain where credentials are created and stored." },
    { metric: "Hero action split", why: "Reveals whether visitors prefer to try the generator or install the extension first.", method: "Compare clicks and completions for each hero action by traffic source." },
    { metric: "Objection patterns", why: "Identifies the doubts the page has not yet resolved.", method: "Record which FAQ items are opened before signup and which pages visitors leave from." },
  ],
};

const qypher: Project = {
  slug: "qypher",
  kind: "website",
  client: "Qypher",
  title: "Making Local-First Security Legible for Qypher",
  category: "Website Design",
  role: "Website design",
  liveUrl: "https://qypher.codes/",
  image: p("hero"),
  stats: [
    { value: "3", label: "Security pillars" },
    { value: "5", label: "FAQ answers" },
    { value: "3", label: "Pricing plans" },
    { value: "2", label: "Hero actions" },
  ],
  summary: "A self-custody password generator, read through the hardest question in security marketing: why should anyone believe it?",
  meta: [
    { label: "Client", value: "Qypher" },
    { label: "Industry", value: "Cybersecurity" },
    { label: "Service", value: "Website Design" },
    { label: "Live site", value: "qypher.codes", href: "https://qypher.codes/" },
  ],
  ...legacyBlank(p("hero")),
  website: qypherCase,
  retrospective,
  cover: {
    src: p("cover"),
    alt: "A dark metal padlock glowing blue against circuit lines on a night navy background",
    tone: "dark",
    glow: "#216BE8",
  },
};

export default qypher;
