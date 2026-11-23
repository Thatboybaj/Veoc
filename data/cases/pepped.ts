import { media } from "../site";
import { legacyBlank } from "./stub";
import type { Project, Retrospective, WebsiteCase } from "./types";

const p = (file: string) => media(`cases/pepped/${file}.webp`);

const img = {
  hero: { src: p("hero"), alt: "Pepped homepage hero: The AI Operating System for Your Business, with an email field, a Get Early Access button and the top of the product dashboard" },
  mobile: { src: p("mobile"), alt: "Pepped homepage hero on a phone, with the headline, email field and full-width Get Early Access button" },
  toolkit: { src: p("toolkit"), alt: "Pepped toolkit row with five capabilities: Access, Plan, Learn, Integrate and Monitor" },
  steps: { src: p("steps"), alt: "From zero to AI hero in 5 steps: a numbered list from Quick Assessment to Monitor Growth beside a photo of a smiling woman at a laptop" },
  problem: { src: p("problem"), alt: "Pepped problem card, AI Isn’t Just for Tech Giants, above a diagram connecting AI tools to the Pepped mark" },
  solution: { src: p("solution"), alt: "Pepped solution card: Your Business, Powered by AI, and made simple" },
  closing: { src: p("closing"), alt: "Pepped enquiry panel with an email field, followed by the Ready to Lead with AI closing statement and footer links" },
  mobileStory: { src: p("mobile-story"), alt: "Three phone screens of the Pepped site: hero, problem card and toolkit list" },
  mobilePath: { src: p("mobile-path"), alt: "Three phone screens of the Pepped site: solution card, numbered steps and enquiry panel" },
  type: { src: p("type"), alt: "The AI Operating System for Your Business, set in TWK Everett with Business highlighted in violet" },
};

const peppedCase: WebsiteCase = {
  accent: "#694EFF",
  tint: "#F2F2FF",
  deep: "#1C086D",
  logo: { src: media("cases/pepped/logo.png"), width: 900, height: 174 },
  url: "https://www.pepped.ai/",
  tagline: "Making AI readiness feel like a first step, not a transformation",
  heroImage: img.hero,
  about: {
    label: "About Project",
    body: "Pepped is an AI readiness platform for businesses that know AI matters but not where to begin. It pairs a readiness assessment with a personalized dashboard, team training, tool integration and progress tracking. The website has one job: help a non-technical owner believe this is within reach, then take a small first step.",
  },
  showcase: [img.toolkit, img.mobile],
  challenge: {
    label: "Challenges & Solutions",
    problem: "The audience is not shopping for AI software. Many owners are unsure they need it, assume it is expensive, and worry it will disrupt a business that already works. A page that opens on models, agents or architecture would lose them before the offer lands.",
    solution: "The page names those doubts in plain language, answers them with one guided system, and breaks the journey into five visible stages. Every section leads back to the same low-commitment action: leave an email and get early access.",
  },
  process: {
    label: "Process",
    title: "How a senior team would sequence it",
    body: "Each stage answers one question: what does a hesitant owner need to believe before giving an email address?",
    stages: [
      { name: "Audience", items: ["Owner mindset", "Adoption barriers", "Language audit"] },
      { name: "Positioning", items: ["Category framing", "Problem and solution", "Plain-language rules"] },
      { name: "Structure", items: ["Page narrative", "Five-stage model", "CTA placement"] },
      { name: "Interface", items: ["Product preview", "Toolkit row", "Responsive layouts"] },
    ],
  },
  concepts: {
    label: "UI Concept",
    title: "Make the effort look finite",
    body: "“AI adoption” has no visible end, which is what makes it intimidating. A numbered path from assessment to monitoring turns it into a sequence with a clear start. The owner only has to commit to step one.",
    image: img.steps,
  },
  sections: [
    {
      label: "Narrative",
      title: "Name the doubt, then remove it",
      body: "Paired Problem and Solution cards put the objection and the answer in one view. The diagram shows scattered AI tools resolving into one Pepped layer, so the idea of an operating system is understood before it is explained.",
      images: [img.problem, img.solution],
    },
    {
      label: "Conversion",
      title: "One small ask, repeated",
      body: "The email field appears in the hero and again after the story, so visitors can act the moment they are convinced. Request Demo stays in the header for buyers who are already further along.",
      images: [img.toolkit, img.closing],
    },
    {
      label: "Responsive",
      title: "The same path in one thumb",
      body: "On a phone, the cards stack into a single reading order and the call to action becomes a full-width button. Owners often meet a product between other tasks, so the argument has to survive a short, interrupted visit.",
      images: [img.mobileStory, img.mobilePath],
    },
  ],
  statement: {
    text: "Does your website make the first step feel small enough to take? We can show you where it doesn’t.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "Technology, without the intimidation",
    colors: [
      { name: "Pepped Violet", hex: "#694EFF", note: "Actions and emphasis" },
      { name: "Deep Indigo", hex: "#1C086D", note: "Icons and depth" },
      { name: "Lilac Mist", hex: "#F2F2FF", note: "Hero and panels" },
      { name: "Graphite", hex: "#22272F", note: "Headlines" },
    ],
    typeFamily: "TWK Everett",
    typeNote: "A warm, slightly characterful grotesque carries both headlines and body. One family keeps the page calm, and the single boxed word in the hero gives it a memorable focal point.",
    typeSpecimen: img.type,
  },
  delivered: {
    label: "On the Live Site",
    title: "The system at a glance",
    items: [
      { value: "5", label: "Toolkit capabilities", body: "Access, Plan, Learn, Integrate and Monitor." },
      { value: "5", label: "Guided steps", body: "A numbered path from assessment to growth." },
      { value: "2", label: "Email capture points", body: "One in the hero, one after the full story." },
      { value: "2", label: "Calls to action", body: "Get Early Access and Request Demo." },
    ],
  },
  disclaimer: "Screens captured from pepped.ai. Staff details in the product preview have been cropped or masked.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The live pepped.ai homepage at desktop and mobile widths",
    "The page’s section order, calls to action and repeated capture points",
    "The visual system: color, type and the product preview",
  ],
  problem: {
    title: "Selling readiness to people unsure they need it",
    body: "Most AI products sell to buyers who have already decided. Pepped speaks to an earlier moment: a business owner with no technical team, a vague sense of urgency and real concerns about cost and disruption. That visitor cannot evaluate features because they do not yet have a frame for what good looks like. The website therefore has to build the frame first, make adoption feel manageable, and offer a next step so small that saying yes carries almost no risk.",
  },
  whyItMattered: {
    body: "For an early-access product, the homepage is the main instrument for turning uncertain interest into a relationship the team can continue. If the first visit feels technical or demanding, the visitor leaves with their doubts confirmed.",
    stakes: [
      "Hesitant owners rarely return to a page that made them feel out of their depth",
      "An early-access list is only useful if it reaches beyond people already fluent in AI",
      "“Operating system” is a big claim that needs a simple explanation close behind it",
    ],
  },
  approach: {
    title: "Raise ability first, then prompt",
    body: "Fogg’s behavior model says action happens when motivation, ability and a prompt meet. Motivation here is uneven and hard to manufacture, so a senior team would work on the other two: make the path feel easy, and keep the prompt small and always nearby.",
    steps: [
      { name: "Reframe who AI is for", body: "Open the argument by placing AI within reach of ordinary businesses, so the visitor sees themselves in the story." },
      { name: "Name the barriers", body: "State expertise, cost and fear of upheaval directly. Objections that are spoken aloud stop working silently in the background." },
      { name: "Show one system", body: "Collapse a confusing market of tools into a single guided layer the owner can picture." },
      { name: "Make the journey finite", body: "Present adoption as five stages with a clear beginning, so the commitment looks bounded." },
      { name: "Ask for very little", body: "Request only an email, at the top and again once the story has done its work." },
    ],
  },
  principles: [
    { name: "Behavior model", source: "B.J. Fogg", application: "A one-field form lowers the effort of acting, so a visitor with only moderate motivation can still take the step." },
    { name: "Problem-solution framing", application: "Side-by-side cards let the visitor recognize their situation before they are shown the answer." },
    { name: "Goal-gradient thinking", source: "Clark Hull", application: "A numbered path makes progress imaginable and gives the first step a visible destination." },
    { name: "Plain language", application: "Short, everyday phrases such as “Plug AI into your systems” keep the page readable for non-technical owners." },
  ],
  decisions: [
    {
      decision: "Lead with a single email field",
      rationale: "A one-field ask suits a visitor who is curious but not ready for a sales conversation.",
      evidence: "The hero centers an email input with a Get Early Access button directly under the headline.",
      image: img.hero,
    },
    {
      decision: "Pair the problem and the solution",
      rationale: "Seeing the objection and the response together shortens the distance between doubt and reassurance.",
      evidence: "Two adjacent bordered cards, labeled Problem and Solution, open the page after the hero.",
      image: img.problem,
    },
    {
      decision: "Reduce the product to five verbs",
      rationale: "Single-word capabilities are easy to scan and remember, and they describe what the owner does rather than how the technology works.",
      evidence: "The toolkit row reads Access, Plan, Learn, Integrate, Monitor, each with one short line.",
      image: img.toolkit,
    },
    {
      decision: "Number the journey",
      rationale: "Numbers imply order and an end point, which directly counters the feeling that AI adoption is open-ended.",
      evidence: "The “From zero to AI hero in 5 steps” section lists stages 01 to 05.",
      image: img.steps,
    },
    {
      decision: "Offer a second path for ready buyers",
      rationale: "Visitors further along should not have to go through the early-access route to talk to the team.",
      evidence: "A Request Demo button stays in the fixed header on desktop, separate from the email capture.",
    },
  ],
  tradeoffs: [
    {
      chose: "Simplicity of message",
      over: "Depth for larger evaluators",
      because: "The primary visitor needs confidence before detail. Technical buyers can be served by the demo path and by deeper pages later.",
    },
    {
      chose: "Two calls to action",
      over: "A single forced path",
      because: "Early access suits the uncertain majority, while a demo keeps the door open for those ready to talk. Clear visual hierarchy keeps them from competing.",
    },
    {
      chose: "A human, lifestyle image in the steps section",
      over: "More product interface",
      because: "For an anxious audience, warmth at the moment of commitment can matter more than another screen of UI.",
    },
  ],
  measureNext: [
    { metric: "Assessment starts", why: "The assessment is the real first step in the product journey.", method: "Track starts per unique visitor, split by traffic source." },
    { metric: "Early-access requests", why: "This is the page’s primary conversion.", method: "Compare submissions from the hero form and the lower form." },
    { metric: "Demo requests", why: "Shows whether the second path attracts a distinct, more ready audience.", method: "Track header button clicks and completed requests by company size." },
    { metric: "Scroll reach to the steps section", why: "Indicates whether the narrative holds attention long enough to explain the journey.", method: "Fire a scroll-depth event when the numbered path enters the viewport." },
  ],
};

const pepped: Project = {
  slug: "pepped",
  kind: "website",
  client: "Pepped",
  title: "Making AI Readiness Feel Achievable",
  category: "Website Design",
  role: "Website design",
  liveUrl: "https://www.pepped.ai/",
  image: p("cover"),
  cover: {
    src: p("cover"),
    alt: "Pepped website on desktop and phone against a violet background",
    tone: "dark",
    glow: "#694EFF",
  },
  coverShowsBrand: true,
  stats: [
    { value: "5", label: "Toolkit capabilities" },
    { value: "5", label: "Guided steps" },
    { value: "2", label: "Email capture points" },
    { value: "2", label: "Calls to action" },
  ],
  summary: "A website that makes AI readiness feel achievable for business owners who are unsure where to start.",
  meta: [
    { label: "Client", value: "Pepped" },
    { label: "Industry", value: "AI Readiness" },
    { label: "Service", value: "Website Design" },
    { label: "Live site", value: "pepped.ai", href: "https://www.pepped.ai/" },
  ],
  ...legacyBlank(p("cover")),
  website: peppedCase,
  retrospective,
};

export default pepped;
