import { media } from "../site";
import { legacyBlank } from "./stub";
import type { Project, Retrospective, WebsiteCase } from "./types";

const p = (file: string) => media(`cases/dot/${file}.webp`);

const img = {
  hero: { src: p("hero"), alt: "Dot homepage hero: Advancing growth and productivity in Africa, beside an image carousel led by a yellow Leap Mobility tricycle" },
  mobile: { src: p("mobile"), alt: "Dot homepage on a phone, with the headline above a photo of the Dot Labs team at work" },
  gap: { src: p("gap"), alt: "Centered statement on black about millions of individuals and SMEs across Africa remaining underserved by traditional financial systems" },
  leap: { src: p("platform-leap"), alt: "One platform, multiple capabilities: an accordion with Leap Mobility open beside a photo of a rider completing onboarding on a phone" },
  labs: { src: p("platform-labs"), alt: "The platform accordion with Dot Labs open beside a photo of two team members working at a laptop" },
  why: { src: p("why"), alt: "Why Dot section: A banking platform designed around growth, with a photo of a smiling Leap driver and a highlighted statement on productive lending" },
  scale: { src: p("scale"), alt: "Dot’s At Scale section on dark green, showing six pill-shaped cards with the figures Dot reports" },
  vision: { src: p("vision"), alt: "Closing vision section: Building long-term financial access for Africa’s everyday economy, with a photo of a team meeting" },
  mobileStory: { src: p("mobile-story"), alt: "Three phone screens of the Dot site: hero, access gap statement and the Leap Mobility platform panel" },
  mobileProof: { src: p("mobile-proof"), alt: "Three phone screens of the Dot site: Why Dot, At Scale and the closing vision" },
  type: { src: p("type"), alt: "Advancing growth and productivity in Africa, set in Dot’s grotesque display face in white and grey on black" },
};

const dotCase: WebsiteCase = {
  accent: "#55A249",
  tint: "#EAF6E7",
  deep: "#0C1F11",
  logo: { src: media("cases/dot/logo.png"), width: 384, height: 264 },
  url: "https://www.dot.ai/",
  tagline: "One banking story for customers, partners, investors and talent",
  heroImage: img.hero,
  about: {
    label: "About Project",
    body: "Dot is a technology-led banking platform serving underserved individuals and businesses across African markets. Its group spans microfinance banking, asset financing, payments and technology. The website has to present those lines as one institution, with enough substance to earn trust from anyone deciding whether to bank, partner, invest or apply.",
  },
  showcase: [img.leap, img.mobile],
  challenge: {
    label: "Challenges & Solutions",
    problem: "A financial group with several business lines has several audiences, and each arrives with a different question. Organize the site around the org chart and the mission disappears. Organize it around the mission alone and visitors cannot find the business that concerns them.",
    solution: "The homepage reads as one argument: why access matters, how one platform addresses it, why this model is different, and where it is heading. The four businesses sit inside that argument as a single interactive module, each with its own route onward.",
  },
  process: {
    label: "Process",
    title: "How a senior team would sequence it",
    body: "Each stage answers one question: what must a first-time visitor understand before they trust a financial institution?",
    stages: [
      { name: "Audiences", items: ["Customers and SMEs", "Partners and investors", "Talent"] },
      { name: "Architecture", items: ["Branded house", "Business line map", "Route planning"] },
      { name: "Narrative", items: ["Mission", "Access gap", "Model and proof"] },
      { name: "Interface", items: ["Hero carousel", "Platform accordion", "Responsive layouts"] },
    ],
  },
  concepts: {
    label: "UI Concept",
    title: "Four businesses, one module",
    body: "An accordion holds Dot MFB, Leap Mobility, Dot Pay and Dot Labs in one place. Opening a line swaps its description and image while the heading stays fixed, so each business reads as a capability of the same platform rather than a separate company.",
    image: img.labs,
  },
  sections: [
    {
      label: "Narrative",
      title: "Start with the gap, not the company",
      body: "Before Dot explains what it offers, a full-screen statement sets out the access problem. The Why Dot section then answers it with the model itself: deposits, productive lending, physical distribution and long-term relationships.",
      images: [img.gap, img.why],
    },
    {
      label: "Trust",
      title: "Proof, then purpose",
      body: "Financial brands earn belief with specifics. The At Scale section gathers the figures Dot reports into one calm grid, and the closing vision turns that record into a long-term commitment. These numbers are Dot’s own and are shown here as part of its site.",
      images: [img.scale, img.vision],
    },
    {
      label: "Responsive",
      title: "A long story, built for phones",
      body: "On mobile, the carousel becomes one focused image, the accordion stacks above its picture, and the figures run as a single column. The order of the argument stays intact on the device many of Dot’s customers are likely to use.",
      images: [img.mobileStory, img.mobileProof],
    },
  ],
  statement: {
    text: "Does your website explain your whole business without losing the people it serves? We can show you where it doesn’t.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "Serious, with signs of life",
    colors: [
      { name: "Growth Green", hex: "#55A249", note: "Emphasis and progress" },
      { name: "Near Black", hex: "#0C0C0C", note: "Hero and vision" },
      { name: "Deep Forest", hex: "#0C1F11", note: "Scale and footer" },
      { name: "Cloud", hex: "#F2F4F7", note: "Light surfaces" },
    ],
    typeFamily: "Grotesque + Inter",
    typeNote: "A wide, confident grotesque carries the headlines, with muted words creating rhythm inside each line. Inter keeps longer explanations neutral and easy to read, as financial content should be.",
    typeSpecimen: img.type,
  },
  delivered: {
    label: "On the Live Site",
    title: "The structure at a glance",
    items: [
      { value: "4", label: "Business lines", body: "Dot MFB, Leap Mobility, Dot Pay and Dot Labs." },
      { value: "6", label: "Story chapters", body: "Mission, gap, platform, model, scale and vision." },
      { value: "6", label: "Reported figures", body: "Published by Dot in its At Scale section." },
      { value: "4", label: "Primary routes", body: "Home, About, Contact and Careers." },
    ],
  },
  disclaimer: "Screens captured from dot.ai. Figures in the At Scale capture are reported by Dot and are not Veoc Tech results. Device screens showing account details have been blurred or left out.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The live dot.ai homepage at desktop and mobile widths",
    "The page’s narrative order and its four-part platform module",
    "The visual system: dark and light pacing, color, type and photography",
  ],
  problem: {
    title: "One site, four businesses, many kinds of visitor",
    body: "Dot operates across banking, asset financing, payments and technology, and its website is read by customers, partners, investors and prospective employees. Each group wants something different, yet all of them need the same underlying reassurance: this is a serious, durable institution. The design problem is to tell a single company story without burying the individual businesses, and to signal financial credibility while still feeling close to the everyday people and small enterprises the platform exists to serve.",
  },
  whyItMattered: {
    body: "In financial services, the website is often an early test of legitimacy. Visitors are judging whether to trust an institution with money, capital or a career, usually before speaking to anyone.",
    stakes: [
      "A fragmented group story can make a broad platform look like unrelated ventures",
      "Partners and investors need to grasp the business model quickly",
      "Customers need to see themselves in the brand, not only its ambition",
    ],
  },
  approach: {
    title: "A branded house, told as one argument",
    body: "A senior team would use a branded-house architecture, where the parent carries trust and each business inherits it, then order the homepage as a persuasive sequence that any audience can follow before branching off.",
    steps: [
      { name: "State the mission", body: "Open on what Dot is working toward, with imagery of real economic activity." },
      { name: "Define the gap", body: "Give the access problem its own moment so the company’s existence feels necessary." },
      { name: "Unify the platform", body: "Show four businesses inside one module, each with a route to learn more." },
      { name: "Explain the model", body: "Clarify how deposits, lending and physical distribution work together." },
      { name: "Close on proof and vision", body: "Move from reported scale to a long-term commitment." },
    ],
  },
  principles: [
    { name: "Branded-house architecture", source: "David Aaker", application: "Shared naming and one visual system let each business borrow credibility from the Dot parent." },
    { name: "Trust signalling", application: "Specific figures, a stated model and restrained design all work as cues of institutional seriousness." },
    { name: "Progressive disclosure", application: "The accordion shows one business at a time, keeping a broad offer digestible." },
    { name: "Narrative pacing", application: "Alternating dark and light sections marks each new chapter and sustains attention down a long page." },
  ],
  decisions: [
    {
      decision: "Give the access gap a full screen",
      rationale: "Isolating one statement slows the reader down and establishes the reason for the company before its offer.",
      evidence: "A centered statement sits alone on black directly after the hero.",
      image: img.gap,
    },
    {
      decision: "Hold four businesses in one accordion",
      rationale: "A single module reinforces “one platform” structurally, and keeps the page from becoming four competing pitches.",
      evidence: "Dot MFB, Leap Mobility, Dot Pay and Dot Labs share one list beside a changing image.",
      image: img.leap,
    },
    {
      decision: "Show people and places, not only interfaces",
      rationale: "For an inclusion-led brand, recognizable local scenes make the mission concrete in a way product UI alone cannot.",
      evidence: "The hero carousel and Why Dot section feature a Leap tricycle, its driver and street settings.",
      image: img.why,
    },
    {
      decision: "Gather proof into one grid",
      rationale: "Keeping reported figures together makes them easy to scan and stops claims from scattering through the story.",
      evidence: "The At Scale section arranges six matching pill-shaped cards on a dark green field.",
      image: img.scale,
    },
    {
      decision: "Use type color to carry emphasis",
      rationale: "Muting selected words creates rhythm and hierarchy without adding decoration, which suits a sober category.",
      evidence: "Headlines such as “Advancing growth and productivity in Africa” mix white with grey words.",
      image: img.hero,
    },
  ],
  tradeoffs: [
    {
      chose: "A corporate story",
      over: "Immediate product conversion",
      because: "With several audiences and business lines, establishing the institution first gives every later route more credibility.",
    },
    {
      chose: "A long scroll narrative",
      over: "Quick paths at the top",
      because: "The argument builds across chapters. Header links and the platform module still give returning visitors a shorter way through.",
    },
    {
      chose: "One accordion for all businesses",
      over: "A visible card for each",
      because: "It protects the single-platform idea, accepting that three of the four descriptions stay hidden until opened.",
    },
  ],
  measureNext: [
    { metric: "Clicks into each business line", why: "Reveals which parts of the group draw attention from the homepage.", method: "Track accordion opens and Learn more clicks per business." },
    { metric: "Partnership enquiries", why: "A core outcome for a platform that grows through partners and distribution.", method: "Tag contact submissions by enquiry type and entry page." },
    { metric: "Careers visits", why: "Talent is a distinct audience the homepage also has to persuade.", method: "Measure click-through from the header Careers link." },
    { metric: "Scroll reach to At Scale", why: "Shows whether visitors stay long enough to reach the proof.", method: "Fire a viewport event when the section appears, split by device." },
  ],
};

const dot: Project = {
  slug: "dot",
  kind: "website",
  client: "Dot",
  title: "One Banking Story for Every Audience",
  category: "Website Design",
  role: "Website design",
  liveUrl: "https://www.dot.ai/",
  image: p("cover"),
  cover: {
    src: p("cover"),
    alt: "Dot website on desktop and phone against a deep green background",
    tone: "dark",
    glow: "#55A249",
  },
  coverShowsBrand: true,
  stats: [
    { value: "4", label: "Business lines" },
    { value: "6", label: "Story chapters" },
    { value: "4", label: "Primary routes" },
  ],
  summary: "A company website that presents a multi-line African banking group as one clear, credible platform.",
  meta: [
    { label: "Client", value: "Dot" },
    { label: "Industry", value: "Financial Services" },
    { label: "Service", value: "Website Design" },
    { label: "Live site", value: "dot.ai", href: "https://www.dot.ai/" },
  ],
  ...legacyBlank(p("cover")),
  website: dotCase,
  retrospective,
};

export default dot;
