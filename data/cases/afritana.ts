import { media } from "../site";
import type { MobileCase, Project, Retrospective } from "./types";

const a = (file: string) => media(`cases/afritana/${file}`);
const screen = (file: string, alt: string) => ({ src: a(`${file}.webp`), alt });

/** Mobile app case study: sections follow the screens chosen from the Afritana Figma file. */
const afritanaCase: MobileCase = {
  accent: "#ff6b01",
  tint: "#fff0e6",
  logo: a("logo.png"),
  heroScreens: [
    screen("discover", "Afritana category and cultural collection browsing screen"),
    screen("home", "Afritana buyer home screen with curated collections"),
    screen("product", "Afritana product page for an Ankara Bubu dress"),
  ],
  scope: {
    title: "The Scope",
    body: "Afritana connects verified African sellers with diaspora buyers around the world. We designed the buyer app, the seller app and the admin side as one system: 90+ mobile screens across eight core flows, built so neither side has to take a stranger’s word for it.",
  },
  overview: [
    screen("onboarding", "Onboarding screen where a user chooses to buy or sell"),
    screen("store", "Seller storefront with product grid"),
    screen("order", "Order details with an escrow timeline"),
    screen("seller", "Seller dashboard with rank, escrow and payouts"),
    screen("rank", "Seller rank details and progress to VIP"),
  ],
  problem: {
    label: "The Problem",
    title: "Cross-border buying asks for two leaps of faith.",
    body: "The buyer pays before seeing the product. The seller ships before knowing the money is safe. Marketplaces usually bury that risk in policy pages. We made it the core of the interface, so trust is visible at every decision.",
  },
  process: {
    label: "Process",
    title: "From marketplace risk to a full product system.",
    body: "We started with the trust problem, not the catalog. Each stage narrowed what the product had to prove to a buyer or seller before asking them to act.",
    stages: [
      { name: "Discovery", items: ["Marketplace goals", "Buyer and seller mapping", "Trust and risk audit"] },
      { name: "UX Design", items: ["User personas", "App flows", "Escrow and dispute logic"] },
      { name: "UI Design", items: ["Brand and color", "Component system", "Buyer and seller screens"] },
      { name: "Handoff", items: ["Edge and empty states", "Admin side", "Developer-ready file"] },
    ],
  },
  research: {
    label: "User Research",
    title: "Two people, one transaction, opposite fears.",
    body: "We framed the product around the two sides of every order. These working personas capture what each needs to believe before they pay or ship.",
    note: "Working assumptions, not interview findings",
    personas: [
      {
        name: "The Diaspora Buyer",
        role: "Lives abroad, shops for home",
        background: "Wants authentic food, fashion and gifts from home, but has been let down by unverified sellers and informal orders over chat.",
        goals: ["Find genuine products from a specific country", "Know when an order will arrive", "Get money back if something goes wrong"],
        frictions: ["No way to judge a seller from far away", "Paying upfront with no protection", "Unclear shipping costs and timelines"],
      },
      {
        name: "The African Seller",
        role: "Runs a small business from a phone",
        background: "Makes or sources quality goods and wants international customers, but has limited tools, reach and confidence in getting paid.",
        goals: ["Reach buyers outside their local market", "Get paid reliably for what they ship", "Build a reputation that brings repeat orders"],
        frictions: ["Unfair disputes with no way to respond", "Complicated listing and payout tools", "Hard to stand out from informal sellers"],
      },
    ],
    insights: [
      { finding: "Buyers fear paying a stranger.", decision: "Escrow status appears at checkout and on every order." },
      { finding: "Sellers fear not being paid.", decision: "Earnings show what is held, pending and paid out." },
      { finding: "Both sides fear unfair disputes.", decision: "Disputes collect evidence from both sides before a decision." },
    ],
  },
  appFlow: {
    label: "App Flow",
    title: "Two journeys that meet at escrow.",
    body: "One role choice splits the app into tailored paths for buying and selling. Both converge on the same protected transaction, so every order ends in a clear, accountable outcome.",
    entry: ["Splash", "Choose role", "Sign up or browse as guest"],
    lanes: [
      { name: "Buyer", steps: ["Set country and interests", "Discover collections", "View product and seller", "Cart and checkout", "Track order"] },
      { name: "Seller", steps: ["Submit ID and address", "Verification review", "Create listing", "Receive and fulfill order", "Grow rank and referrals"] },
    ],
    hub: { title: "Payment held in escrow", body: "Funds stay protected until the buyer confirms delivery." },
    outcomes: [
      { title: "Delivered", body: "Buyer confirms, escrow releases to the seller, and a review follows." },
      { title: "Disputed", body: "Both sides submit evidence for the case to be reviewed." },
      { title: "Resolved", body: "Full refund, partial refund or release to the seller." },
    ],
  },
  brand: {
    label: "Logo / App icon",
    title: "A mark that carries the cart.",
    body: "The “af” monogram folds a shopping cart into the letterforms. Set in white on a single saturated orange, it stays recognizable at app-icon size and warm enough for a brand built on culture rather than discounts.",
  },
  pillars: {
    label: "Product Strategy",
    title: "Four decisions shaped every screen.",
    items: [
      {
        title: "Verify before selling",
        body: "Sellers submit ID and proof of address before they can publish or get paid, so the “verified” badge means something.",
      },
      {
        title: "Escrow by default",
        body: "Payment is held until delivery is confirmed. The status appears at checkout, on the order and in the seller’s earnings.",
      },
      {
        title: "Shop by culture",
        body: "Discovery runs on collections and regions, because diaspora buyers often search for home before they search for a product.",
      },
      {
        title: "Reward good behavior",
        body: "Seller ranks and referrals turn delivery speed, low disputes and word of mouth into visibility and rewards.",
      },
    ],
  },
  system: {
    colorsLabel: "Colors / Palette",
    colorsTitle: "One signal color.",
    colorsBody: "Orange is reserved for action and status. Everything else stays neutral, so product photography and textile patterns carry the color on screen.",
    colors: [
      { name: "Orange", hex: "#FF6B01" },
      { name: "Orange Light", hex: "#FFF0E6" },
      { name: "Black 900", hex: "#0B0B0B" },
      { name: "Black 500", hex: "#191A19" },
      { name: "Black 300", hex: "#656665" },
      { name: "Ash", hex: "#F8F8F8" },
      { name: "Line", hex: "#E8E8E8" },
    ],
    typeLabel: "Typography / Fonts",
    typeFamily: "Satoshi",
    typeWeights: "Regular / Medium / Bold",
    typeBody: "A geometric sans that stays friendly at display sizes and legible at 12 px, where order details and escrow notes live.",
    typeSpecimen: { src: a("type-headline.webp"), alt: "African Goods Delivered Globally With Verified Trust, set in Satoshi" },
  },
  flows: [
    {
      label: "Screens / Onboarding",
      title: "Onboarding",
      body: "The first question is the only one that matters: are you here to buy or to sell? That choice splits the product into two tailored journeys. Guests can browse first, and buyers set a home country and interests to personalize the feed from day one.",
      screens: [
        screen("splash", "Afritana splash screen with the white logo on orange"),
        screen("onboarding", "Role selection: I’m here to buy or I’m here to sell"),
        screen("personalize", "Profile setup with country and category preferences"),
      ],
    },
    {
      label: "Home / Discovery / Storefront",
      title: "Discovery",
      body: "Home leads with curated collections and sellers near the buyer’s chosen region. Cultural collections such as Ghanaian textiles and the taste of Lagos make browsing feel like a market, and every storefront keeps the seller’s rating and reviews in view.",
      tone: "tint",
      screens: [
        screen("home", "Buyer home with promotions, curated collections and trending items"),
        screen("discover", "Categories and cultural collections"),
        screen("store", "Seller storefront with rating, tabs and products"),
      ],
    },
    {
      label: "Product / Checkout / Confirmation",
      title: "Checkout",
      body: "The product page puts imagery, seller rating and variants ahead of everything else. Checkout is three clear steps with familiar payment options, and the confirmation tells buyers exactly what happens next.",
      screens: [
        screen("product", "Product page with size, color and add to cart"),
        screen("checkout", "Secure checkout, payment method step"),
        screen("confirmed", "Order confirmed screen"),
      ],
    },
    {
      label: "Orders / Escrow / Disputes",
      title: "Escrow you can see",
      body: "Every order shows a timeline from payment to release, so buyers always know where their money is. When something goes wrong, a structured dispute collects evidence from both sides and ends in a clear resolution: refund, partial refund or release to the seller.",
      tone: "tint",
      steps: ["Paid to escrow", "Shipped", "Delivered", "Escrow released"],
      screens: [
        screen("order", "Order details with the payment and delivery timeline"),
        screen("dispute", "Dispute screen with evidence and case activity"),
      ],
    },
    {
      label: "Seller / Verification / Listings",
      title: "Seller tools",
      body: "Many sellers run their business entirely from a phone. Verification is a short guided upload, listings are one form, and the dashboard answers three questions at a glance: what is in escrow, what has been paid and what needs attention.",
      screens: [
        screen("verify", "Seller verification with ID and proof of address"),
        screen("seller", "Seller dashboard with rank, escrow balance and quick links"),
        screen("listing", "Add listing form"),
      ],
    },
    {
      label: "Rank / Referrals / Growth",
      title: "Growth built in",
      body: "Seller ranks show exactly what it takes to reach the next tier: order completion, dispute rate, delivery speed and rating. Referrals give buyers and sellers a reason to bring the next person in, turning trust into the marketplace’s acquisition channel.",
      tone: "tint",
      screens: [
        screen("rank", "Rank details with progress to VIP and metrics"),
        screen("referral", "Refer and earn dashboard with link and QR code"),
      ],
    },
  ],
  closing: {
    title: "Trust became the interface.",
    body: "Afritana’s advantage is not a longer catalog. It is that verification, escrow and accountability are visible at the exact moment someone decides whether to pay, ship or come back. The result is a complete product system, ready to grow from one marketplace into a trusted home for African commerce.",
  },
};

const retrospective: Retrospective = {
  disclaimer:
    "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The Afritana buyer and seller screens shown in this case study",
    "The escrow, dispute, verification and seller rank flows in the product design",
    "Established guidance on marketplace trust and risk at the point of decision",
  ],
  problem: {
    title: "Two strangers, one payment, an ocean between them.",
    body: "A diaspora buyer pays before seeing the product, and an African seller ships before knowing the money is safe. Each side carries a risk the other cannot remove. Marketplaces often answer that risk with policy pages, which sit away from the moment someone is actually deciding. A senior team would treat trust as the product’s core interaction: what does this person need to see, right now, to feel safe paying, shipping or coming back? Catalog, checkout and seller tools would all follow from that question.",
  },
  whyItMattered: {
    body: "In a cross-border marketplace, hesitation at a single point of risk can stop a transaction that both sides wanted.",
    stakes: [
      "Buyers who cannot judge a distant seller may leave before paying",
      "Sellers who doubt they will be paid have little reason to list",
      "A dispute that feels unfair can end the relationship for both sides",
    ],
  },
  approach: {
    title: "Move trust from the policy page to the decision.",
    body: "The design places proof of safety inside the flows where buyers and sellers commit.",
    steps: [
      { name: "Split by role", body: "Ask one question at the start, then give buyers and sellers tailored journeys." },
      { name: "Verify supply", body: "Require ID and proof of address before a seller can publish or be paid." },
      { name: "Hold the money visibly", body: "Show escrow status at checkout, on each order and in seller earnings." },
      { name: "Structure the failure case", body: "Give disputes evidence from both sides and a defined set of resolutions." },
      { name: "Reward reliability", body: "Tie seller rank to completion, disputes, delivery speed and rating." },
    ],
  },
  principles: [
    {
      name: "Risk reduction at the point of decision",
      source: "Marketplace design",
      application: "Escrow status appears at checkout and on every order, where a buyer is weighing the risk.",
    },
    {
      name: "Visibility of system status",
      source: "Nielsen’s usability heuristics",
      application: "The order timeline shows where the money and the delivery are at each stage.",
    },
    {
      name: "Reciprocal accountability",
      source: "Two-sided marketplace design",
      application: "Verification, reviews and dispute evidence ask both sides to stand behind a transaction.",
    },
    {
      name: "Goal-gradient motivation",
      source: "Behavioral design",
      application: "Seller rank shows progress toward VIP and the specific measures that move it.",
    },
  ],
  decisions: [
    {
      decision: "Make the first choice buy or sell",
      rationale: "The two roles have different fears and tasks, so a shared path would serve neither well.",
      evidence: "Onboarding opens on a role selection between buying and selling.",
      image: screen("onboarding", "Role selection: I’m here to buy or I’m here to sell"),
    },
    {
      decision: "Turn escrow into a visible timeline",
      rationale: "A status a buyer can read is more reassuring than a promise in a policy.",
      evidence: "Order details show the stages from payment through delivery to escrow release.",
      image: screen("order", "Order details with the payment and delivery timeline"),
    },
    {
      decision: "Give disputes a defined structure",
      rationale: "A clear process protects both parties when a transaction goes wrong.",
      evidence: "The dispute screen collects evidence and shows case activity.",
      image: screen("dispute", "Dispute screen with evidence and case activity"),
    },
    {
      decision: "Answer the seller’s money question first",
      rationale: "Many sellers run their business from a phone and need to know where they stand at a glance.",
      evidence: "The seller dashboard surfaces rank, escrow balance and quick links.",
      image: screen("seller", "Seller dashboard with rank, escrow balance and quick links"),
    },
    {
      decision: "Organize discovery around culture",
      rationale: "Diaspora buyers often look for home before they look for a specific product.",
      evidence: "Discovery features cultural collections and regions alongside categories.",
      image: screen("discover", "Categories and cultural collections"),
    },
  ],
  tradeoffs: [
    {
      chose: "Verification before a seller can publish",
      over: "Instant seller onboarding",
      because: "It slows supply, but it gives the verified badge real meaning for buyers.",
    },
    {
      chose: "Escrow by default",
      over: "Immediate payment to sellers",
      because: "Sellers wait for release, while both sides gain a protected transaction.",
    },
    {
      chose: "Culture-led discovery",
      over: "A purely category-led catalog",
      because: "It gives the marketplace a distinct reason to exist, at the cost of more curation.",
    },
  ],
  measureNext: [
    {
      metric: "Checkout completion",
      why: "It shows whether visible escrow eases the buyer’s hesitation at payment.",
      method: "Funnel from cart through payment, compared across new and returning buyers.",
    },
    {
      metric: "Seller verification completion",
      why: "It reveals how much friction the trust requirement adds to supply.",
      method: "Funnel from starting verification to approval, with drop-off by step.",
    },
    {
      metric: "Dispute rate and resolution time",
      why: "It tests whether the structured process is fair and workable.",
      method: "Track disputes per order, time to resolution and outcome type.",
    },
    {
      metric: "Repeat purchase",
      why: "Trust that holds up should bring buyers back.",
      method: "Cohort view of buyers who place another order within a set period.",
    },
  ],
};

const afritana: Project = {
  slug: "afritana",
  kind: "mobile",
  client: "Afritana",
  title: "Afritana Marketplace App",
  category: "Mobile App Design",
  image: a("cover-mockup.webp"),
  cover: {
    src: a("cover-mockup.webp"),
    alt: "Afritana welcome screen on a phone standing on a translucent orange table in angled light",
    tone: "dark",
    glow: "#ff6b01",
  },
  coverShowsBrand: true,
  stats: [
    { value: "90+", label: "Mobile screens" },
    { value: "8", label: "Core flows" },
    { value: "3", label: "Product surfaces" },
    { value: "4", label: "Escrow stages" },
  ],
  summary: "A trust-first marketplace connecting verified African sellers with diaspora buyers worldwide.",
  meta: [
    { label: "Industry", value: "Cross-border Marketplace" },
    { label: "Platform", value: "Mobile App + Admin" },
    { label: "Scope", value: "Product Strategy, UI/UX" },
    { label: "Audience", value: "African Sellers, Diaspora Buyers" },
  ],
  metrics: [],
  quote: { text: "", author: "Veoc Tech", role: "Design Engineering" },
  challenge: "",
  gallery: [],
  approach: [],
  feature: { src: a("cover.jpg"), alt: "" },
  highlights: [],
  outcome: { statement: "", body: "" },
  closing: [],
  mobile: afritanaCase,
  retrospective,
};

export default afritana;
