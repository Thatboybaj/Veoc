import { media } from "../site";
import { legacyBlank } from "./stub";
import type { MobileCase, Project, Retrospective } from "./types";

const g = (file: string) => media(`cases/gasleet/${file}`);
const screen = (file: string, alt: string) => ({ src: g(`${file}.webp`), alt });

const shots = {
  splash: screen("splash", "Gasleet splash screen with the flame logo over a delivery photo and the line Smarter Cooking Gas. Delivered. Tracked. Secured."),
  tracking: screen("onboarding-tracking", "Onboarding slide headed Real-Time Tracking, explaining smart monitoring of how much gas is left"),
  signUp: screen("sign-up", "Sign Up form with first and last name, email, phone number and password fields, and a Sign up with Google option"),
  gasProfile: screen("gas-profile", "User Gas Profile question asking which cylinder size the user has, from 3kg to above 25kg, with an I don’t know option"),
  home: screen("home", "Home dashboard with a balance card, a real-time gas level gauge at 72 percent with days remaining, quick actions and consumption history"),
  paymentRoute: screen("payment-route", "Order a Gas form under a Payment Route sheet offering Pay with Card, Pay with Bank Transfer and Pay via Online"),
  pin: screen("confirm-pin", "Confirm with PIN screen with four digit boxes, a number pad and a Confirm button"),
  orderSuccess: screen("order-successful", "Order successful receipt showing the amount in naira, transaction ID, type, fulfilment date, status and volume, with Download and Share"),
  subscribe: screen("subscribe-plan", "Subscription plans behind a confirmation sheet for the Smart Plan with an auto renewal toggle"),
  confirmed: screen("subscription-confirmed", "Subscription Confirmed screen with a Gasleet cylinder illustration, a check mark and a Go to Cylinders button"),
  paused: screen("subscription-paused", "Subscription screen for a paused Smart Plan with Resume and Cancel buttons above the Business+ Plan"),
  cylinder: screen("cylinder-details", "Cylinder detail view with a gas level gauge, size, location, last and next refill dates, sensor ID and a safety status"),
  history: screen("order-history", "Order History list with search, sort and filter controls and instant and subscription orders with prices"),
  activities: screen("activities", "Activities screen with a delivery truck illustration and a delivery timeline from Order Received to Your gas Delivered"),
  support: screen("support", "Support screen with chat, call and WhatsApp options and links to LinkedIn, Twitter, Instagram and Facebook"),
};

/** Mobile app case study: screens chosen from the Gasleet Figma page, with personal data masked. */
const gasleetCase: MobileCase = {
  accent: "#076C93",
  tint: "#DDF6FF",
  logo: g("logo.png"),
  heroScreens: [shots.cylinder, shots.home, shots.activities],
  scope: {
    title: "The Scope",
    body: "Gasleet is a mobile app for ordering and subscribing to cooking gas, with a live view of how much is left in the cylinder. We designed the app as one connected system: onboarding and a short gas profile, a gauge-led home, instant orders, subscription plans, three payment routes, PIN confirmation, cylinder management, order history, delivery tracking and support, across 105 mobile frames.",
  },
  overview: [shots.tracking, shots.home, shots.paymentRoute, shots.cylinder, shots.activities],
  problem: {
    label: "The Problem",
    title: "Running out of gas is usually a surprise.",
    body: "A cylinder gives little warning before it empties, and a refill depends on someone remembering to order it in time. The product had to make the gas level visible, turn that information into a timely order or a plan, and keep payment and delivery clear enough that people would trust an app with something they cook with every day.",
  },
  process: {
    label: "Process",
    title: "From a gas level to a delivered refill.",
    body: "The file is grouped by what a household does with its gas: set up, check, order, subscribe, pay, manage cylinders and follow a delivery. The stages below follow that structure.",
    stages: [
      { name: "Framing", items: ["Instant and planned refills", "Cylinder safety", "Payment trust"] },
      { name: "UX Design", items: ["Gas profile questions", "Order and subscribe flows", "Payment routes and PIN"] },
      { name: "UI Design", items: ["Gauge-led dashboard", "Teal and flame-orange palette", "Aeonik type scale"] },
      { name: "Handoff", items: ["Empty and paused states", "Receipts and history", "Support and legal pages"] },
    ],
  },
  research: {
    label: "User Research",
    title: "Two ways to keep the stove lit.",
    body: "No interview data sits behind this section. These personas are design assumptions inferred from the screens, including the questions the gas profile asks, written so the reasoning is easy to challenge.",
    note: "Working assumptions, not interview findings",
    personas: [
      {
        name: "The Household Cook",
        role: "Refills one home cylinder",
        background: "Assumed to order when the gas runs low, often at short notice, and to care most about speed and knowing when the next refill is due.",
        goals: ["See how much gas is left", "Order a refill in a few steps", "Know when the delivery will arrive"],
        frictions: ["Gas runs out without warning", "Unsure which cylinder size or plan fits", "Has to trust a payment before delivery"],
      },
      {
        name: "The Planner",
        role: "Prefers scheduled deliveries",
        background: "Assumed to manage gas for a larger household or small business, and to value a monthly plan, usage insight and more than one cylinder.",
        goals: ["Subscribe to a plan that fits usage", "Track consumption over time", "Pause or change a plan without calling anyone"],
        frictions: ["Plans with unclear limits", "Losing track of several cylinders", "Cancelling being the only way to take a break"],
      },
    ],
    insights: [
      { finding: "Assumption: people do not know when their gas will run out.", decision: "The home screen leads with a gas level gauge and estimated days remaining." },
      { finding: "Assumption: new users cannot judge which plan suits them.", decision: "A short gas profile asks about refill habits and cylinder size before plans are recommended." },
      { finding: "Assumption: paying for gas in an app needs reassurance.", decision: "Every payment route ends in PIN confirmation and an itemised receipt." },
    ],
  },
  appFlow: {
    label: "App Flow",
    title: "One gauge, two ways to refill.",
    body: "After onboarding, sign-up and a short gas profile, everything starts from the gauge on the home screen. Households either order a refill now or move to a subscription that schedules it for them.",
    entry: ["Onboarding slides", "Sign up and verify", "Gas profile"],
    lanes: [
      { name: "Order now", steps: ["Choose gas type", "Set quantity", "Review summary", "Choose payment route", "Confirm with PIN"] },
      { name: "Subscribe", steps: ["Compare plans", "Confirm plan", "Pay", "Plan activated", "Pause or resume"] },
    ],
    hub: { title: "The gas level gauge", body: "Gas level and days remaining for the cylinder, shown first on home and again in each cylinder’s detail view." },
    outcomes: [
      { title: "Delivered", body: "Activities follow the order from received to dispatch, out for delivery and delivered." },
      { title: "Recorded", body: "Order history keeps each instant and subscription order with a receipt to download or share." },
      { title: "Managed", body: "Cylinders show size, location, refill dates, sensor ID and a safety status in one place." },
    ],
  },
  brand: {
    label: "Logo / App icon",
    title: "A flame that also reads as a spiral.",
    body: "The Gasleet mark folds a flame-orange shape around a teal one, which reads as both a flame and a spiral. The file explores the icon on white, teal and orange grounds, and the same two colours carry through the product’s actions and alerts.",
  },
  pillars: {
    label: "Product Strategy",
    title: "Four decisions shaped every screen.",
    items: [
      { title: "Lead with the level", body: "The gauge and days remaining sit above everything else on home, because they decide whether anything else needs doing." },
      { title: "Ask before recommending", body: "Six short profile questions about refills, cylinder size and household come before any plan is offered." },
      { title: "Confirm every payment the same way", body: "Card, bank transfer and online payment all end in the same PIN step and receipt, so trust does not depend on the route." },
      { title: "Let plans bend", body: "Subscribers can pause and resume a plan as well as cancel it, so a quiet month does not mean starting over." },
    ],
  },
  system: {
    colorsLabel: "Colors / Palette",
    colorsTitle: "Teal for trust, flame for action.",
    colorsBody: "Gasleet Teal (#076C93) carries headings, primary buttons and the gauge card. Flame Orange (#D64A2B) marks the brand flame, plan cards and secondary actions, while green is kept for safe status and confirmed states.",
    colors: [
      { name: "Gasleet Teal", hex: "#076C93" },
      { name: "Flame Orange", hex: "#D64A2B" },
      { name: "Ink", hex: "#111827" },
      { name: "Safe Green", hex: "#00AA4E" },
      { name: "Sky Tint", hex: "#DDF6FF" },
      { name: "Flame Tint", hex: "#FFF2EF" },
      { name: "Grey", hex: "#888888" },
    ],
    typeLabel: "Typography / Fonts",
    typeFamily: "Aeonik",
    typeWeights: "Light / Regular / Medium / Bold",
    typeBody: "A clean grotesque used across headings, labels and body copy. Medium carries titles and figures such as gas levels and prices, while Light and Regular keep supporting text quiet.",
    typeSpecimen: { src: g("type-headline.webp"), alt: "Real-Time Tracking, with a line about smart gas monitoring, set in Aeonik" },
  },
  flows: [
    {
      label: "Onboarding / Sign up / Gas profile",
      title: "Getting started",
      body: "Onboarding slides introduce tracking, instant orders and smarter usage. Sign-up stays short, and a gas profile then asks how the household uses gas, with a line under each question explaining why it is asked.",
      screens: [shots.tracking, shots.signUp, shots.gasProfile],
    },
    {
      label: "Home / Dashboard",
      title: "The level comes first",
      body: "Home opens on the gas level gauge with an estimate of days remaining. Balance, quick actions for subscription and usage stats, and consumption history sit below, with Subscribe always in reach.",
      tone: "tint",
      screens: [shots.home, shots.cylinder],
    },
    {
      label: "Order gas / Payment / PIN",
      title: "Order a refill in one pass",
      body: "An order needs a gas type, a quantity and any extra details. A summary confirms recipient, volume, amount and address, then the user picks card, bank transfer or online payment and confirms with a PIN before a receipt appears.",
      steps: ["Choose route", "Confirm PIN", "Receipt"],
      screens: [shots.paymentRoute, shots.pin, shots.orderSuccess],
    },
    {
      label: "Subscribe / Pause",
      title: "Plans that can take a break",
      body: "Plans list price, refill range and features side by side. Subscribing asks for one confirmation with an auto renewal toggle, and an active plan can later be paused, resumed or upgraded from the same screen.",
      tone: "tint",
      steps: ["Choose plan", "Confirmed", "Pause or resume"],
      screens: [shots.subscribe, shots.confirmed, shots.paused],
    },
    {
      label: "Activities / Order history",
      title: "Know where the gas is",
      body: "Activities turn a delivery into a short timeline, from order received to delivered, with the scheduled date for subscribers. Order history keeps every order searchable, with a receipt behind each one.",
      screens: [shots.activities, shots.history, shots.orderSuccess],
    },
    {
      label: "Support / Brand",
      title: "Help without hunting",
      body: "Support offers chat, a phone line and WhatsApp in one list, with social links below. The splash screen sets the brand promise before any of it: smarter cooking gas, delivered, tracked and secured.",
      tone: "tint",
      screens: [shots.support, shots.splash],
    },
  ],
  closing: {
    title: "Gas you can see is gas you can plan.",
    body: "Gasleet’s value rests on one change: knowing how much gas is left before it runs out. Every decision in this design builds on that, from a gauge that leads the home screen to plans that can pause, and payments that end in the same confirmation every time.",
  },
};

const retrospective: Retrospective = {
  disclaimer:
    "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the design file. It does not report research findings or measured results.",
  basis: [
    "The Gasleet Figma page: 105 mobile frames across onboarding, ordering, subscriptions, payments, cylinders, history, activities and support",
    "The visible structure of the gauge, gas profile, payment and subscription flows",
    "Established guidance on visibility of system status, progressive disclosure and payment confirmation",
  ],
  problem: {
    title: "An essential household supply with almost no visibility.",
    body: "Cooking gas runs out without warning, so refills tend to be reactive and urgent. Gasleet has to solve three linked problems. Visibility: households need to see their gas level and how long it will last. Commitment: a subscription only works if people can judge which plan fits their usage and adjust it when life changes. Trust: paying in advance for a delivery requires clear confirmation, receipts and a way to follow the order. A senior team would design these as one system, because better visibility is only useful if acting on it feels safe and simple.",
  },
  whyItMattered: {
    body: "Gas is used every day, so a late refill disrupts meals and routines, and a confusing payment or plan can push people back to buying in person.",
    stakes: [
      "Without a clear level, the app gives little reason to open it before an emergency",
      "A plan that does not fit usage leads to cancellations rather than adjustments",
      "Unclear payment or delivery status undermines trust in paying ahead",
    ],
  },
  approach: {
    title: "Make the level visible and every refill path predictable.",
    body: "The design treats the gas level as the starting point and builds both refill paths from it.",
    steps: [
      { name: "Lead with the gauge", body: "Put gas level and days remaining at the top of home and in every cylinder’s detail view." },
      { name: "Profile before plans", body: "Ask a few questions about usage and cylinder size so plan choices are grounded in the household’s needs." },
      { name: "Unify payment", body: "Offer three payment routes that all end in the same PIN confirmation and receipt." },
      { name: "Keep plans flexible", body: "Let subscribers pause, resume or upgrade rather than only cancel." },
      { name: "Show the delivery", body: "Turn each order into a visible timeline and a searchable history." },
    ],
  },
  principles: [
    {
      name: "Visibility of system status",
      source: "Nielsen’s usability heuristics",
      application: "The gauge, days remaining, safety status and delivery timeline keep the household informed without asking.",
    },
    {
      name: "Progressive disclosure",
      source: "Interaction design",
      application: "Sign-up asks for basics only, and plan details and cylinder data come once the user has a reason to need them.",
    },
    {
      name: "Explain the ask",
      source: "Form design guidance",
      application: "Each gas profile question carries a short purpose line saying what the answer is used for.",
    },
    {
      name: "Consistent confirmation",
      source: "Payment flow patterns",
      application: "Card, bank and online payments share one PIN step and one receipt layout.",
    },
  ],
  decisions: [
    {
      decision: "Make the gas gauge the first thing on home",
      rationale: "The level decides whether any other action is needed, so it deserves the most prominent place.",
      evidence: "The home screen opens with a Real-time Gas Level Gauge card showing the level and estimated days remaining.",
      image: shots.home,
    },
    {
      decision: "Ask a short gas profile before recommending plans",
      rationale: "People are more likely to choose and keep a plan that reflects how they actually use gas.",
      evidence: "Six User Gas Profile questions cover refill frequency, cylinder size, household and scheduling, each with a purpose line.",
      image: shots.gasProfile,
    },
    {
      decision: "End every payment route in a PIN",
      rationale: "One confirmation pattern builds trust faster than three different ones.",
      evidence: "The Payment Route sheet offers card, bank transfer and online payment, followed by a Confirm with PIN screen.",
      image: shots.pin,
    },
    {
      decision: "Offer pause alongside cancel",
      rationale: "A temporary break keeps a subscriber who might otherwise leave.",
      evidence: "An active Smart Plan shows Pause and Cancel, and a paused plan shows Resume and Cancel.",
      image: shots.paused,
    },
    {
      decision: "Show delivery as a timeline",
      rationale: "Seeing progress reduces uncertainty after paying in advance.",
      evidence: "Activities lists Order Received, Preparing for Dispatch, Out for Delivery and Delivered with times and status tags.",
      image: shots.activities,
    },
  ],
  tradeoffs: [
    {
      chose: "A gas profile during onboarding",
      over: "Letting users reach home immediately",
      because: "Better plan recommendations are worth a few extra steps, at the cost of a longer first session.",
    },
    {
      chose: "Three payment routes",
      over: "A single default payment method",
      because: "It meets people where they already pay, while the shared PIN step keeps the experience consistent.",
    },
    {
      chose: "Pausing a plan",
      over: "A simpler subscribe or cancel model",
      because: "Flexibility helps retention, though it adds states that operations and billing must support.",
    },
  ],
  measureNext: [
    {
      metric: "Gas profile completion",
      why: "It tests whether the questions feel worth answering before plans are shown.",
      method: "Funnel from the first profile question to the plan recommendation, by question.",
    },
    {
      metric: "Refills ordered before empty",
      why: "It shows whether the gauge changes behaviour from reactive to planned ordering.",
      method: "Compare the gas level at the time of each order across instant and subscription users.",
    },
    {
      metric: "Payment confirmation drop-off",
      why: "It reveals whether any payment route or the PIN step causes abandonment.",
      method: "Track orders that reach the payment sheet against confirmed receipts, by route.",
    },
    {
      metric: "Pause versus cancel",
      why: "It tests whether pausing keeps subscribers who would otherwise leave.",
      method: "Cohort view of paused plans that resume, compared with direct cancellations.",
    },
  ],
};

const cover = g("cover.webp");

const gasleet: Project = {
  slug: "gasleet",
  kind: "mobile",
  client: "Gasleet",
  title: "Gasleet Cooking Gas App",
  category: "Mobile App Design",
  role: "UI/UX design",
  image: cover,
  cover: {
    src: cover,
    alt: "Three Gasleet phone screens showing cylinder details, the gas level dashboard and delivery tracking on a teal background",
    tone: "dark",
    glow: "#076C93",
  },
  coverShowsBrand: false,
  stats: [
    { value: "105", label: "Mobile frames" },
    { value: "6", label: "Gas profile questions" },
    { value: "3", label: "Payment routes" },
    { value: "3", label: "Plan tiers" },
  ],
  summary: "A cooking gas app that shows how much gas is left and lets households order refills or subscribe to scheduled delivery.",
  meta: [
    { label: "Industry", value: "Energy, Cooking Gas" },
    { label: "Platform", value: "Mobile App" },
    { label: "Scope", value: "UI/UX Design" },
    { label: "Market", value: "Nigeria (NGN)" },
  ],
  ...legacyBlank(cover),
  mobile: gasleetCase,
  retrospective,
};

export default gasleet;
