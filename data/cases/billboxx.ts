import { media } from "../site";
import { legacyBlank } from "./stub";
import type { CaseImage, Project, Retrospective, WebsiteCase } from "./types";

const b = (file: string) => media(`cases/billboxx/${file}.webp`);

const img = {
  hero: { src: b("hero"), alt: "Billboxx home hero: Pay and Get Paid on Time, Every time, above a Create Account button and a dashboard preview framed by bill, cash flow and receivables cards" },
  benefits: { src: b("benefits"), alt: "Unlock Exclusive Benefits: a navy panel listing accelerated access to cash, operational efficiency and real-time financial clarity beside a financing offer card" },
  mobile: { src: b("mobile"), alt: "Three phone layouts of the Billboxx site: the home hero, the International banking page and the Cards page" },
  how: { src: b("how-it-works"), alt: "Discover how it works in 4 simple ways: cards for creating invoices, tracking payments, automated reconciliation and cash flow financing" },
  finance: { src: b("finance-teams"), alt: "Home page row For Finance Teams: From Record-Keeping to Strategic Control, beside bill details and a new reminder form" },
  procurement: { src: b("procurement-teams"), alt: "Home page row For Procurement Teams: A Stronger Supply Chain, Without Funding It Yourself, beside a sample cash flow report email" },
  owners: { src: b("business-owners"), alt: "For Business Owners page section: Billboxx is NOT a loan provider, beside a stack of banknotes behind a red prohibition sign" },
  capital: { src: b("capital-managers"), alt: "For Capital Managers page section: The Billboxx Model, beside stacked loan request and loan offer detail cards" },
  international: { src: b("international"), alt: "International banking section: Bank Without Borders, with a currency conversion card between naira and US dollar fields" },
  domestic: { src: b("domestic"), alt: "Domestic banking section: Smart Domestic Banking, with the same International and Domestic switch and an Account Funding block" },
  billing: { src: b("billing"), alt: "Billing page section: Take control of your revenue cycle, with cards for invoice creation, automated follow-ups, real-time tracking and business workflows" },
  cards: { src: b("cards"), alt: "Cards page section: One Platform for All Your Payments, with a phone showing a virtual card and a hand holding a physical Billboxx card" },
  school: { src: b("school-guide"), alt: "The School Owner’s Guide landing page: Using unpaid fees to secure credit, with a Download the Guide button and four benefit cards around a photo" },
  guide: { src: b("business-guide"), alt: "The Business Owner’s Guide landing page: Turn unpaid and overdue invoices into instant cash, above two tablets showing the guide cover" },
} satisfies Record<string, CaseImage>;

const billboxxCase: WebsiteCase = {
  accent: "#174078",
  tint: "#eef3fa",
  deep: "#0c2448",
  logo: { src: b("logo"), width: 1088, height: 234 },
  url: "",
  tagline: "One finance platform, told four different ways",
  heroImage: img.hero,
  about: {
    label: "About Project",
    body: "Billboxx brings business banking, invoicing, collections, payments, cards and receivables financing into one platform. The website had to explain that range to very different readers: owners waiting to be paid, finance teams running the process, procurement teams relying on suppliers and capital partners looking for somewhere to deploy funds.",
  },
  showcase: [img.benefits, img.mobile],
  challenge: {
    label: "Challenges & Solutions",
    problem: "A product that banks, bills, pays and finances can look like four unrelated tools, and the people it serves want different things from it. A business owner wants to be paid sooner. A procurement lead wants suppliers to stay healthy. A capital partner wants credible, monitored opportunities. One generic homepage would speak to none of them clearly.",
    solution: "The site separates the platform story from the audience stories. Product pages cover banking, billing, payments, cards and multi-user access, with banking split into International and Domestic views. Four audience pages restate the same platform for owners, finance teams, procurement teams and capital managers, and two downloadable guides give school owners and business owners a slower way in.",
  },
  process: {
    label: "Process",
    title: "How the site is structured",
    body: "Each layer answers a different first question: what is it, is it for me, and what do I do next?",
    stages: [
      { name: "Platform", items: ["Home hero", "Four ways it works", "Benefits panel"] },
      { name: "Products", items: ["Banking: International and Domestic", "Billing and Payments", "Cards and Multi-user"] },
      { name: "Audiences", items: ["Business owners", "Finance teams", "Procurement teams", "Capital managers"] },
      { name: "Guides and trust", items: ["School Owner’s Guide", "Business Owner’s Guide", "About, FAQ and legal pages"] },
    ],
  },
  concepts: {
    label: "UI Concept",
    title: "Four jobs, shown as product",
    body: "The home page reduces the platform to four actions: create and send invoices, track payments, reconcile automatically and access cash flow financing. Each card carries a small slice of real interface and a direct next step, so a visitor sees the workflow before reading about it.",
    image: img.how,
  },
  sections: [
    {
      label: "Audiences on the home page",
      title: "One platform, read from the reader’s side",
      body: "Below the product overview, the home page gives each audience its own row with a short argument in their language and a matching piece of interface. Finance teams see bills and reminders. Procurement teams see a supplier cash flow report.",
      images: [img.finance, img.procurement],
    },
    {
      label: "Audience pages",
      title: "Address the objection each reader brings",
      body: "Each audience page follows the same arc: the reader’s problem, how Billboxx fits, why it is different and a FAQ. The emphasis changes. Business owners are told plainly that Billboxx is not a loan provider, while capital managers see how verified invoices become structured financing.",
      images: [img.owners, img.capital],
    },
    {
      label: "Banking",
      title: "International and Domestic, one switch apart",
      body: "Banking comes in two versions that share a layout. A segmented switch at the top of the navy panel moves between Bank Without Borders, built around currency conversion, and Smart Domestic Banking, built around account funding, payouts and transfers.",
      images: [img.international, img.domestic],
    },
    {
      label: "Billing, Payments and Cards",
      title: "Every product page shows its own tools",
      body: "Billing explains the revenue cycle through invoice creation, scheduled follow-ups and tracking. Cards closes on a single navy panel tying virtual and physical cards back to banking, transfers and credit, so each product reads as part of one account.",
      images: [img.billing, img.cards],
    },
    {
      label: "Guides",
      title: "A slower door for specific businesses",
      body: "Two guide landing pages give school owners and general business owners a downloadable resource instead of an immediate signup. They reuse the platform’s feature blocks underneath, so a reader who arrives for the guide still meets the product.",
      images: [img.school, img.guide],
    },
  ],
  statement: {
    text: "Does your platform serve more people than one homepage can talk to? We can help you give each of them a way in.",
    cta: "Book an Audit",
    href: "/contact",
  },
  system: {
    label: "Colors & Typography",
    title: "Banking navy, a lime signal",
    colors: [
      { name: "Billboxx Navy", hex: "#174078", note: "Headlines, buttons and feature panels" },
      { name: "Billboxx Lime", hex: "#92C22C", note: "Logo, announcement bar and active states" },
      { name: "Graphite", hex: "#393939", note: "Body copy" },
      { name: "Mist", hex: "#F8F8F8", note: "Card and section surfaces" },
    ],
    typeFamily: "Gotham + Inter, with Playfair Display",
    typeNote: "Gotham carries the home and banking pages, Inter sets the audience pages and dense interface copy, and a Playfair Display italic marks the one phrase in a headline that matters most. Navy does most of the work, and lime is kept for the logo and signals.",
    typeSpecimen: { src: b("type"), alt: "Pay and Get Paid on Time, Every time, set in the Billboxx headline style with a navy italic serif second line" },
  },
  delivered: {
    label: "What We Delivered",
    title: "Inside the design",
    items: [
      { value: "18", label: "Desktop frames", body: "Home, product, audience, guide, company and legal pages." },
      { value: "17", label: "Mobile layouts", body: "Phone versions of the pages at 440 px wide." },
      { value: "4", label: "Audience pages", body: "Owners, finance, procurement and capital managers." },
      { value: "2", label: "Guide pages", body: "One for school owners, one for business owners." },
    ],
  },
  disclaimer: "Screens are from the Figma design file and the site is not public, so wording may change. Amounts, rates, customer names and other figures inside the screens are placeholder design content, not Billboxx results or terms.",
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the design file. It does not report research findings, launch details or measured results.",
  basis: [
    "The Billboxx Figma page: 18 desktop frames and 17 mobile layouts",
    "The section order shared by the four audience pages and two guide pages",
    "The interface fragments drawn into the marketing pages, such as invoices, reminders and financing cards",
  ],
  problem: {
    title: "One product, four buyers, no shared vocabulary",
    body: "Billboxx combines banking, billing, payments, cards and receivables financing. That breadth is the point, but it creates a messaging problem. A business owner thinks in terms of waiting to be paid. A finance team thinks about reconciliation and control. A procurement lead worries about suppliers running short of cash. A capital partner asks about risk and monitoring. Lead with any one of these and the others feel like an afterthought, while a generic all-in-one message gives nobody a reason to keep reading.",
  },
  whyItMattered: {
    body: "Financial products ask for trust before they deliver anything. If a reader cannot quickly see that a page understands their role, they are unlikely to hand over business details or move money.",
    stakes: [
      "Readers who see the wrong framing may file Billboxx as a lender, a bank or an invoicing tool and stop there",
      "Supply chain and capital audiences are buyers with long decisions, and they need material they can share internally",
      "A platform this broad risks feeling like a bundle unless each product page visibly connects back to one account",
    ],
  },
  approach: {
    title: "Separate the platform story from the reader story",
    body: "A senior team would explain the product once, then retell it for each audience without inventing a different product each time.",
    steps: [
      { name: "Name the jobs", body: "Reduce the platform to a handful of actions, such as invoicing, tracking, reconciling and financing, and show each with interface." },
      { name: "Split by product", body: "Give banking, billing, payments, cards and multi-user access their own pages, with banking divided into International and Domestic views." },
      { name: "Split by reader", body: "Write a page per audience that starts from their problem and ends with a FAQ, reusing the same product evidence." },
      { name: "Offer a slower entry", body: "Add downloadable guides for readers who are not ready to sign up, starting with school owners and business owners." },
    ],
  },
  principles: [
    { name: "Audience segmentation", source: "Marketing practice", application: "Four audience pages restate one platform in the language of owners, finance teams, procurement teams and capital managers." },
    { name: "Consistency and standards", source: "Nielsen’s usability heuristics", application: "Audience pages share the same problem, solution, difference and FAQ order, so readers who visit more than one never have to relearn the page." },
    { name: "Show, don’t tell", application: "Invoices, reminders, transfers and financing offers appear as interface fragments rather than icons, letting readers judge the product directly." },
    { name: "Category contrast", source: "Positioning theory, Ries and Trout", application: "The business owners page states that Billboxx is not a loan provider, correcting a likely first assumption about receivables financing." },
  ],
  decisions: [
    {
      decision: "Build a page for each audience",
      rationale: "Owners, finance teams, procurement teams and capital partners decide on different grounds, so each needs its own argument and its own call to action.",
      evidence: "The file holds For Business Owners, For Finance Teams, For Procurement (Supply Chain) Teams and For Capital Managers pages, each with a distinct primary button.",
      image: img.procurement,
    },
    {
      decision: "Say what Billboxx is not",
      rationale: "Early payment against invoices is easy to mistake for lending, which carries cost and stigma for a small business. Naming the difference early removes a reason to leave.",
      evidence: "The business owners page has a Why It’s Different section headed Billboxx is NOT a loan provider, with a crossed-out stack of banknotes.",
      image: img.owners,
    },
    {
      decision: "Put International and Domestic banking behind one switch",
      rationale: "Most readers need one of the two. A shared layout with a segmented control keeps both available without doubling the navigation.",
      evidence: "Both banking pages open their navy feature panel with the same International and Domestic toggle, with the active option in lime.",
      image: img.international,
    },
    {
      decision: "Draw product fragments into every marketing section",
      rationale: "For a finance product, a believable interface is stronger evidence than illustration and teaches the workflow before signup.",
      evidence: "The four ways section, audience rows and product pages carry invoice forms, bill details, reminder settings and financing offer cards.",
      image: img.how,
    },
    {
      decision: "Offer guides alongside signup",
      rationale: "Some readers, such as school owners, need to understand the model before acting. A guide gives them a lower commitment next step.",
      evidence: "The School Owner’s Guide and The Business Owner’s Guide pages lead with a Download the Guide button and reuse the platform feature blocks below.",
      image: img.school,
    },
  ],
  tradeoffs: [
    {
      chose: "Separate audience pages",
      over: "A single page with tabs for each audience",
      because: "Each reader gets a focused page that can be shared on its own, at the cost of more pages to keep consistent as the product changes.",
    },
    {
      chose: "Product-led imagery",
      over: "Mainly lifestyle photography",
      because: "Interface fragments carry more evidence for a finance tool, though the audience pages still use photography to show the people each page is for.",
    },
    {
      chose: "A restrained navy and lime palette",
      over: "A different colour per product or audience",
      because: "One palette keeps banking, billing, payments and cards reading as one account, even if individual pages are less distinct at a glance.",
    },
  ],
  measureNext: [
    { metric: "Account creation by entry page", why: "Shows which product and audience pages move readers to sign up.", method: "Attribute completed signups to the first page of each session." },
    { metric: "Audience page reach", why: "Tests whether readers find the page written for them.", method: "Track visits to each audience page from the home rows and the main navigation." },
    { metric: "Guide downloads and follow-up", why: "Indicates whether guides bring in readers who later sign up.", method: "Tag guide downloads and compare later signups against readers who did not download." },
    { metric: "Banking switch use", why: "Reveals whether readers need International, Domestic or both.", method: "Log toggle selections and the banking actions that follow." },
    { metric: "FAQ opens by question", why: "Highlights objections the pages above do not yet answer.", method: "Record each accordion open by page and move frequent answers higher." },
  ],
};

const billboxx: Project = {
  slug: "billboxx",
  kind: "website",
  client: "Billboxx",
  title: "One Finance Platform, Four Front Doors",
  category: "Website Design",
  image: img.hero.src,
  cover: {
    src: b("cover"),
    alt: "Billboxx home page on desktop and phone, on a deep navy background",
    tone: "dark",
    glow: "#92c22c",
  },
  coverShowsBrand: true,
  stats: [
    { value: "18", label: "Desktop frames" },
    { value: "17", label: "Mobile layouts" },
    { value: "4", label: "Audience pages" },
    { value: "2", label: "Guide pages" },
  ],
  summary: "A marketing website for a business banking, billing and payments platform, with dedicated pages for owners, finance teams, procurement teams and capital managers.",
  role: "UI/UX design",
  meta: [
    { label: "Client", value: "Billboxx" },
    { label: "Industry", value: "Business Finance" },
    { label: "Role", value: "UI/UX design" },
    { label: "Platform", value: "Desktop and mobile web" },
  ],
  ...legacyBlank(img.hero.src),
  website: billboxxCase,
  retrospective,
};

export default billboxx;
