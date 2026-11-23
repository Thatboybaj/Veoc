import { media } from "../site";
import type { Project, Retrospective, WebsiteCase } from "./types";

const p = (file: string) => media(`cases/pipsherpa/${file}.webp`);

const pipSherpaCase: WebsiteCase = {
  accent: "#2f63ea",
  tint: "#edf3ff",
  deep: "#071c45",
  logo: { src: media("cases/pipsherpa/logo.png"), width: 483, height: 96 },
  url: "https://pipsherpa.com/",
  tagline: "Turning a trading journal into a discipline system",
  heroImage: { src: p("hero"), alt: "PipSherpa homepage: Stop trading on hope. Build a system that survives." },
  about: {
    label: "About Project",
    body: "PipSherpa helps forex and prop-firm traders follow their own rules. It connects read-only to MT4 and MT5, journals every trade automatically and warns traders about oversized risk, revenge trades and rule drift while they can still act. The website had to make that difference clear to people who have heard every trading promise before.",
  },
  showcase: [
    { src: p("system"), alt: "PipSherpa feature cards for planning, protecting the account and weekly review" },
    { src: media("cases/pipsherpa/mobile.webp"), alt: "PipSherpa homepage on a phone" },
  ],
  challenge: {
    label: "Challenges & Solutions",
    problem: "Trading journals are a crowded category of dense dashboards, profit promises and long feature lists. PipSherpa’s real value is behavioral, which is harder to show. Traders are also rightly wary of connecting an account to anything, so the page had to earn trust before it asked for a signup.",
    solution: "We moved the story from profit to discipline. The message speaks to the moment a trader breaks their own rules, trust signals sit directly under the call to action, and the page shows real product states instead of describing features. A no-card trial keeps the first step small.",
  },
  process: {
    label: "Process",
    title: "How we shaped it",
    body: "Each stage answered one question: what does a skeptical trader need to see before they will connect an account?",
    stages: [
      { name: "Discovery", items: ["Category review", "Competitor messaging", "Trader pain points"] },
      { name: "Positioning", items: ["Core narrative", "Objection mapping", "Responsible claims"] },
      { name: "Web Design", items: ["Page structure", "UI concepts", "Product previews", "Responsive layouts"] },
      { name: "Build", items: ["Risk calculator", "Pricing and FAQ", "Trust and legal pages"] },
    ],
  },
  concepts: {
    label: "UI Concepts",
    title: "One status, right when it matters",
    body: "Most trading tools bury the answer in charts. PipSherpa’s interface opens on a single question: can I take this trade? A live status, the trader’s own limits and one clear warning replace the usual wall of numbers, and the homepage leads with that same view.",
    image: { src: p("dash"), alt: "PipSherpa Today dashboard showing a live caution on planned risk" },
  },
  sections: [
    {
      label: "Product Story",
      title: "A loop, not a feature list",
      body: "Plan, trade, review, improve. Organizing the page around the routine traders need to build makes the product easy to understand and gives every feature a reason to exist.",
      images: [
        { src: p("loop"), alt: "The four-step PipSherpa loop" },
        { src: p("damage"), alt: "Feature grid with stop-trading alerts, risk sizing, AI coach and prop-firm tracking" },
      ],
    },
    {
      label: "Conversion",
      title: "Let visitors feel the risk",
      body: "An interactive calculator shows what a losing streak really costs using numbers the visitor chooses. A side-by-side of trading with and without a system then turns that moment into the reason to start a trial.",
      images: [
        { src: p("risk"), alt: "Interactive risk calculator showing the cost of a losing streak" },
        { src: p("diff"), alt: "Comparison of trading with and without a system" },
      ],
    },
  ],
  statement: {
    text: "Does your website explain what makes your product different? We can show you where it doesn’t.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "Calm by design",
    colors: [
      { name: "Sherpa Blue", hex: "#2F63EA", note: "Action and focus" },
      { name: "Deep Navy", hex: "#071C45", note: "Headlines and text" },
      { name: "Mist", hex: "#EDF3FF", note: "Surfaces" },
      { name: "White", hex: "#FFFFFF", note: "Cards and space" },
    ],
    typeFamily: "Gilroy + General Sans",
    typeNote: "A confident geometric headline over a clean, readable body. In a category full of neon and urgency, the light palette and steady type signal composure.",
    typeSpecimen: { src: media("cases/pipsherpa/type-headline.webp"), alt: "Stop trading on hope. Build a system that survives, set in the PipSherpa headline style" },
  },
  delivered: {
    label: "What We Delivered",
    title: "Built into the experience",
    items: [
      { value: "12", label: "Strategy templates", body: "Traders start from a structured plan or a blank one." },
      { value: "4", label: "Alert channels", body: "App, email, Telegram and notifications." },
      { value: "2", label: "Platforms, read-only", body: "MT4 and MT5. PipSherpa never places a trade." },
      { value: "3", label: "Pricing tiers", body: "Every plan starts with a 7-day free trial." },
    ],
  },
  disclaimer: "Trading involves risk. PipSherpa is a discipline and journaling tool, not financial advice.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The shipped PipSherpa homepage and its section order",
    "The product states shown on the page, including the Today dashboard and risk calculator",
    "The positioning, challenge and solution described in this case study",
  ],
  problem: {
    title: "Selling discipline in a category built on promises",
    body: "Trading journals compete in a crowded field of dense dashboards, profit promises and long feature lists. PipSherpa’s real value is behavioral: it helps a trader follow their own rules at the moment they are tempted to break them. That is harder to show than a chart. The audience has also heard every trading promise before and is rightly wary of connecting an account to anything new. The page therefore had to make an intangible benefit concrete, avoid implying financial gain, and earn enough trust to justify a first step.",
  },
  whyItMattered: {
    body: "In trading, credibility is the product’s first feature. A page that sounds like the rest of the category would be judged like the rest of the category, and a responsible tool would lose its main point of difference.",
    stakes: [
      "Profit-led messaging would undermine a product whose purpose is risk discipline",
      "Account connection is a high-trust request that needs reassurance before it is made",
      "A feature-first page would hide the behavioral change that sets PipSherpa apart",
    ],
  },
  approach: {
    title: "Move the story from profit to discipline",
    body: "A senior team would build the page around the moment a trader breaks a rule, then let the product answer that moment directly and responsibly.",
    steps: [
      { name: "Name the real enemy", body: "Speak to trading on hope and broken rules, a tension the audience recognises, rather than promising returns." },
      { name: "Place trust beside the ask", body: "Keep read-only access and trial terms close to the call to action, where hesitation is highest." },
      { name: "Show one clear state", body: "Lead with a status that answers a single question: can I take this trade?" },
      { name: "Teach a routine", body: "Organise features into a loop of plan, trade, review and improve, so each has a reason to exist." },
      { name: "Let visitors feel the risk", body: "Use an interactive calculator with the visitor’s own numbers, then contrast trading with and without a system." },
    ],
  },
  principles: [
    { name: "Loss aversion", source: "Kahneman and Tversky", application: "The calculator frames the cost of a losing streak, a more honest motivator here than the prospect of gains." },
    { name: "Fogg behavior model", source: "BJ Fogg", application: "A no-card trial lowers the effort of the first step at the point motivation peaks." },
    { name: "Recognition over recall", source: "Nielsen’s heuristics", application: "A live status and visible limits replace the need to interpret a wall of numbers." },
    { name: "Habit loops", application: "Plan, trade, review, improve presents the product as a repeatable routine rather than a set of tools." },
  ],
  decisions: [
    {
      decision: "Lead with discipline instead of profit",
      rationale: "It separates PipSherpa from category promises and stays consistent with what a journaling tool can responsibly claim.",
      evidence: "The homepage headline reads “Stop trading on hope. Build a system that survives.”",
      image: { src: p("hero"), alt: "PipSherpa homepage headline about trading on a system instead of hope" },
    },
    {
      decision: "Open the product on a single status",
      rationale: "A trader under pressure needs an answer more than an analysis, so the interface puts the decision first.",
      evidence: "The Today dashboard shows a live caution on planned risk alongside the trader’s limits.",
      image: { src: p("dash"), alt: "PipSherpa Today dashboard with a live caution on planned risk" },
    },
    {
      decision: "Structure features as a loop",
      rationale: "A routine is easier to understand and remember than a list, and it reflects the habit the product is trying to build.",
      evidence: "A four-step section presents plan, trade, review and improve as one cycle.",
      image: { src: p("loop"), alt: "The four-step PipSherpa loop" },
    },
    {
      decision: "Make risk interactive",
      rationale: "A number the visitor chooses feels personal in a way a generic warning cannot.",
      evidence: "The risk calculator shows what a losing streak costs using visitor-selected values.",
      image: { src: p("risk"), alt: "Interactive calculator showing the cost of a losing streak" },
    },
  ],
  tradeoffs: [
    {
      chose: "A calm, light visual language",
      over: "The neon urgency common in trading products",
      because: "Composure supports the message of discipline, even if it draws less immediate attention in a loud category.",
    },
    {
      chose: "Responsible, modest claims",
      over: "Stronger performance promises",
      because: "Long-term trust and honesty matter more for this product than a sharper short-term hook.",
    },
    {
      chose: "A small first step through a no-card trial",
      over: "An immediate paid commitment",
      because: "Lowering the barrier suits a wary audience, while accepting that some trial users will not be ready to continue.",
    },
  ],
  measureNext: [
    { metric: "Trial start rate", why: "Shows whether the discipline message moves visitors to take the first step.", method: "Track call-to-action clicks and completed signups by traffic source." },
    { metric: "Calculator engagement", why: "Tests whether the interactive moment contributes to intent.", method: "Log calculator use and compare trial starts between users and non-users." },
    { metric: "Account connection rate", why: "The clearest measure of whether trust carried through after signup.", method: "Follow the funnel from new trial to connected read-only account." },
    { metric: "Objection engagement", why: "Reveals which doubts the page has not yet resolved.", method: "Record FAQ opens and visits to trust and legal pages before signup." },
  ],
};

const pipSherpa: Project = {
  slug: "pipsherpa",
  kind: "website",
  client: "PipSherpa",
  title: "Turning a Trading Journal into a Discipline System",
  category: "Website Design",
  image: p("hero"),
  coverShowsBrand: true,
  stats: [
    { value: "12", label: "Strategy templates" },
    { value: "4", label: "Alert channels" },
    { value: "2", label: "Trading platforms" },
    { value: "3", label: "Pricing tiers" },
  ],
  summary: "A trading journal repositioned around one promise: catch the mistake while you can still act.",
  meta: [
    { label: "Client", value: "PipSherpa" },
    { label: "Industry", value: "Trading Software" },
    { label: "Service", value: "Website + Product Design" },
    { label: "Live site", value: "pipsherpa.com", href: "https://pipsherpa.com/" },
  ],
  metrics: [],
  quote: { text: "", author: "Veoc Tech", role: "Product Positioning" },
  challenge: "",
  gallery: [],
  approach: [],
  feature: { src: p("hero"), alt: "" },
  highlights: [],
  outcome: { statement: "", body: "" },
  closing: [],
  website: pipSherpaCase,
  retrospective,
  cover: {
    src: p("hero"),
    alt: "PipSherpa homepage: Stop trading on hope. Build a system that survives.",
    tone: "light",
    glow: "#2f63ea",
  },
};

export default pipSherpa;
