import { media } from "../site";
import { legacyBlank } from "./stub";
import type { MobileCase, Project, Retrospective } from "./types";

const g = (file: string) => media(`cases/greatiby/${file}`);
const screen = (file: string, alt: string) => ({ src: g(`${file}.webp`), alt });

const shots = {
  splash: screen("splash", "GreatIBY splash screen with the tan coin monogram on black"),
  trade: screen("onboarding-trade", "Onboarding slide of a man checking coins on his phone, headed Fast. Reliable. Borderless."),
  access: screen("onboarding-access", "Onboarding slide of a woman using her phone while seated on a large Bitcoin coin"),
  login: screen("login", "Welcome Back login form with email, password, reset link and Continue with Google"),
  pin: screen("create-pin", "Create Transaction PIN screen with four digit boxes, a keypad and an I’ll do this later link"),
  security: screen("security", "Security and Privacy settings with Change Password and Change Transaction PIN"),
  home: screen("home-modules", "Detail of the Home modules: balance card with Fund, Send, Swap and More, a Complete KYC prompt, and a coin watchlist"),
  wallets: screen("wallets", "Manage Wallets list with Naira, Bitcoin and USDT balances and a New Wallet button"),
  rates: screen("rates", "Rates and Watchlist screen with Buy Rates, Sell Rates and Watchlist tabs above a searchable coin list"),
  swapEmpty: screen("swap-empty", "Empty Swap Money form with BTC to NGN selectors, today’s rate, charges and a disabled Continue button"),
  swapQuote: screen("swap-quote", "Completed Swap Money form showing the rate, the charge and the amount to be received before Continue"),
  bills: screen("bills-detail", "Detail of Buy Airtime: network provider picker above an amount with an inline Insufficient Funds warning"),
  activities: screen("activities", "Activities empty state with search, filters for Crypto Swaps, NGN Payouts and Bill Payments, and bottom navigation"),
  limits: screen("limits", "Account Limits screen with three KYC tiers, their transaction limits and requirements, and Upgrade to Tier 2"),
};

const greatibyCase: MobileCase = {
  accent: "#C4CDC2",
  tint: "#F6F7F6",
  logo: g("logo.png"),
  heroScreens: [shots.wallets, shots.swapQuote, shots.rates],
  scope: {
    title: "The Scope",
    body: "GreatIBY brings naira, Bitcoin and USDT into one mobile wallet, alongside swaps, live rates and everyday bill payments. We designed the iOS app as a single system, from first launch and account security to wallets, transactions, verification tiers and activity history.",
  },
  overview: [shots.trade, shots.home, shots.swapQuote, shots.bills, shots.limits],
  problem: {
    label: "The Problem",
    title: "Crypto and everyday money carry different levels of risk.",
    body: "Buying airtime should feel routine. Swapping Bitcoin should feel deliberate. Put both in one app and either the simple task inherits crypto’s anxiety, or the high-stakes task inherits the casual speed of a top-up. The design had to hold both without making people relearn the app for each.",
  },
  process: {
    label: "Process",
    title: "From two financial worlds to one transaction model.",
    body: "The work reads as a sequence of narrowing questions: what people need to trust, what every money movement has in common, and what can wait until later.",
    stages: [
      { name: "Discovery", items: ["Product and currency scope", "Risk mapping by task", "Regulatory touchpoints"] },
      { name: "UX Design", items: ["Working personas", "Shared transaction flow", "KYC tier logic"] },
      { name: "UI Design", items: ["Olive color system", "Inter Display type scale", "Wallet and payment screens"] },
      { name: "Handoff", items: ["Empty and error states", "Filled and disabled forms", "iOS frame set"] },
    ],
  },
  research: {
    label: "User Research",
    title: "Two habits, one wallet.",
    body: "No interview data sits behind this section. These personas are design assumptions inferred from the product’s screens, written to make the reasoning behind them easy to challenge.",
    note: "Working assumptions, not interview findings",
    personas: [
      {
        name: "The Everyday Spender",
        role: "Pays for daily needs in naira",
        background: "Assumed to open the app for quick, repeated tasks such as airtime, data and electricity, with limited interest in crypto.",
        goals: ["Finish a payment in moments", "Reuse saved beneficiaries", "See clearly whether a payment went through"],
        frictions: ["Crypto language around simple tasks", "Retyping the same details", "Finding out too late that funds are short"],
      },
      {
        name: "The Crypto Holder",
        role: "Moves value between coins and naira",
        background: "Assumed to watch prices, hold more than one asset and convert to naira when needed, with close attention to the rate and fees.",
        goals: ["Compare buy and sell rates", "Know the exact amount before confirming", "Keep balances across assets in one view"],
        frictions: ["Hidden charges at conversion", "Unclear rate at the moment of commitment", "Verification limits that appear mid-task"],
      },
    ],
    insights: [
      { finding: "Assumption: fees create the most doubt at conversion.", decision: "Swap shows rate, charges and the received amount before Continue." },
      { finding: "Assumption: repeat payments should not need retyping.", decision: "Bill forms offer Save as beneficiary and a beneficiaries link." },
      { finding: "Assumption: verification feels heavy at sign-up.", decision: "KYC appears as a Home prompt and a clear three-tier ladder." },
    ],
  },
  appFlow: {
    label: "App Flow",
    title: "Many money tasks, one way to finish them.",
    body: "After sign-in, Home routes people into wallets, swaps and payments. Each path collects its own details before a transaction is confirmed with a PIN and closed with a clear ending.",
    entry: ["Splash", "Onboarding", "Log in or sign up", "Create transaction PIN"],
    lanes: [
      { name: "Crypto", steps: ["Check rates and watchlist", "Choose wallets", "Enter swap amount", "Review rate and charges"] },
      { name: "Everyday", steps: ["Choose a service", "Pick a provider", "Enter or reuse details", "Check amount against balance"] },
    ],
    hub: { title: "Confirm with transaction PIN", body: "A deliberate checkpoint between entering a transaction and completing it." },
    outcomes: [
      { title: "Success", body: "A confirmation states what happened, with a route home and to the receipt." },
      { title: "Blocked early", body: "Inline warnings, such as insufficient funds, appear before confirmation." },
      { title: "Recorded", body: "Transactions collect in Activities, filtered by swaps, payouts and bills." },
    ],
  },
  brand: {
    label: "Logo / App icon",
    title: "A monogram minted as a coin.",
    body: "The G, I and B interlock inside a circle, with the two vertical strokes of a currency sign at top and bottom. It reads as a coin first and initials second, which suits a wallet that handles more than one kind of money.",
  },
  pillars: {
    label: "Product Strategy",
    title: "Four decisions shaped every screen.",
    items: [
      {
        title: "One transaction pattern",
        body: "Airtime, data and electricity share one rhythm of provider, details and amount, so learning one task teaches the rest.",
      },
      {
        title: "Numbers before commitment",
        body: "Rate, charges, available balance and received amount sit in view before the primary action becomes the next step.",
      },
      {
        title: "Verification in stages",
        body: "Three visible tiers connect each requirement to what it unlocks, turning compliance into a path rather than a wall.",
      },
      {
        title: "Calm by default",
        body: "Muted olive carries actions while orange and red are saved for warnings, coin marks and moments that need attention.",
      },
    ],
  },
  system: {
    colorsLabel: "Colors / Palette",
    colorsTitle: "A quieter color for money.",
    colorsBody: "Crypto products often reach for neon. GreatIBY is built on an olive scale centered on Primary 500, #5F705C, with a tan drawn from the logo. Bright color is held back for status, so a warning still stands out.",
    colors: [
      { name: "Primary 500", hex: "#5F705C" },
      { name: "Olive 200", hex: "#C4CDC2" },
      { name: "Olive 400", hex: "#7A8B76" },
      { name: "Olive 50", hex: "#F6F7F6" },
      { name: "Coin Tan", hex: "#BDAA92" },
      { name: "Warning", hex: "#F99F07" },
      { name: "Gray 400", hex: "#8696AA" },
      { name: "Gray 50", hex: "#F6F7F9" },
    ],
    typeLabel: "Typography / Fonts",
    typeFamily: "Inter Display",
    typeWeights: "Regular / Medium",
    typeBody: "A neutral sans with tight tracking keeps large balances compact and leaves 12 and 14 px labels easy to read beside them.",
    typeSpecimen: { src: g("type-headline.webp"), alt: "Fast. Reliable. Borderless. set in Inter Display" },
  },
  flows: [
    {
      label: "Splash / Onboarding",
      title: "A plain-spoken welcome",
      body: "Three illustrated slides introduce the product with one repeated promise and one primary action. Warm, human illustration softens a category that can feel technical before a new user has entered a single detail.",
      screens: [shots.splash, shots.trade, shots.access],
    },
    {
      label: "Login / PIN / Security",
      title: "Security with a way through",
      body: "Sign-in stays familiar, with email, password and Google. The transaction PIN is separate from the password, so moving money has its own lock, and both can be changed from one short settings page.",
      tone: "tint",
      screens: [shots.login, shots.pin, shots.security],
    },
    {
      label: "Home / Wallets / Rates",
      title: "Everything at a glance",
      body: "Home leads with the balance and four actions: Fund, Send, Swap and More. Wallets separate naira, Bitcoin and USDT, while rates and the watchlist keep market context one tap away instead of crowding the first screen.",
      screens: [shots.home, shots.wallets, shots.rates],
    },
    {
      label: "Swap / Quote / Confirm",
      title: "A swap with no surprises",
      body: "Send and receive stack around a single reversal control. The rate, the charge and the final amount stay visible as the form fills, and Continue stays disabled until there is something valid to confirm.",
      tone: "tint",
      steps: ["Choose assets", "Enter amount", "Review the quote", "Continue"],
      screens: [shots.swapEmpty, shots.swapQuote],
    },
    {
      label: "Bills / Activities",
      title: "Everyday payments, kept simple",
      body: "Airtime, data and electricity share one form pattern: provider, details, amount. A shortfall appears directly under the amount, before the PIN step. Activities then gives every transaction a home, with filters by type and a designed empty state.",
      screens: [shots.bills, shots.activities],
    },
    {
      label: "KYC / Account Limits",
      title: "Verification as a ladder",
      body: "A prompt card on Home invites people to finish setup, and Account Limits shows exactly what each tier asks for and what it allows. The next step is always named on the button.",
      tone: "tint",
      screens: [shots.limits, shots.home],
    },
  ],
  closing: {
    title: "Two kinds of money, one way of working.",
    body: "GreatIBY’s design does not ask people to become crypto experts to pay a bill, or to treat a Bitcoin swap like a top-up. A shared transaction pattern, visible numbers and staged verification give each task the right amount of care.",
  },
};

const retrospective: Retrospective = {
  disclaimer:
    "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The GreatIBY iOS design file: onboarding, wallets, swap, bills, limits, security and activity frames",
    "The file’s color and type variables, including the olive primary scale and Inter Display styles",
    "Established usability and fintech patterns, applied here as reasoning rather than as test evidence",
  ],
  problem: {
    title: "One wallet, two very different risk profiles",
    body: "GreatIBY combines volatile crypto assets with routine naira payments. Those jobs ask for opposite behavior: a data top-up should be nearly effortless, while a Bitcoin conversion deserves a pause and a clear view of the price. Regulation adds a third pressure, because identity checks must happen without driving new users away before they see any value. The core design problem was making routine tasks feel safe and high-stakes tasks feel deliberate, inside one consistent product that a person could learn once and trust every time they moved money.",
  },
  whyItMattered: {
    body: "In a wallet, interface ambiguity is a financial risk. A misunderstood rate or a mistaken confirmation costs real money and can be hard to reverse, so clarity is part of the product’s safety.",
    stakes: [
      "Unclear fees or rates at conversion can undermine trust in the whole product",
      "Heavy verification at sign-up can lose people before their first transaction",
      "Inconsistent payment flows raise the chance of costly mistakes",
      "A crowded home screen can bury the few actions people came to take",
    ],
  },
  approach: {
    title: "Standardize the transaction, then stage the commitment",
    body: "A senior team would resist designing swaps, airtime, data and electricity as separate features. It would define one transaction grammar first, then decide where each kind of risk needs friction and where friction should be removed.",
    steps: [
      { name: "Map tasks by risk", body: "Sort every money movement by frequency, value and reversibility to decide how much confirmation each one needs." },
      { name: "Define one skeleton", body: "Use the same order everywhere: details, amount, PIN, outcome, receipt. New services then inherit a pattern people already know." },
      { name: "Surface numbers early", body: "Show rate, charges, balance and final amount before commitment, and catch problems inline instead of after the PIN." },
      { name: "Stage verification", body: "Let people enter at a basic tier and connect each further identity step to a concrete, visible increase in limits." },
      { name: "Design the edges", body: "Treat disabled, insufficient-funds, empty and success states as core product, since that is where trust is won or lost." },
    ],
  },
  principles: [
    {
      name: "Jakob’s law",
      source: "Jakob Nielsen",
      application: "Balance cards, quick actions, PIN pads and receipts follow banking conventions, so crypto features arrive inside a familiar frame.",
    },
    {
      name: "Error prevention",
      source: "Nielsen’s usability heuristics",
      application: "Disabled actions, a transaction PIN and an inline funds warning stop mistakes before money moves rather than explaining them afterward.",
    },
    {
      name: "Progressive disclosure",
      application: "KYC is split into three tiers, so identity and address requests arrive only when someone wants what they unlock.",
    },
    {
      name: "Recognition over recall",
      source: "Nielsen’s usability heuristics",
      application: "Provider logos, coin icons and saved beneficiaries let people choose what they can see instead of remembering details.",
    },
  ],
  decisions: [
    {
      decision: "Show the full quote before Continue",
      rationale: "Conversion is the moment of highest doubt. Keeping the rate, charge and received amount together lets someone check the deal without leaving the form.",
      evidence: "The Swap Money screen lists Today’s rate, Charges and You will receive above the primary action.",
      image: shots.swapQuote,
    },
    {
      decision: "Warn about insufficient funds at the amount",
      rationale: "Catching a shortfall where the number is entered avoids a failed attempt after the PIN, which would feel far more alarming.",
      evidence: "Buy Airtime shows a red Insufficient Funds message directly beneath the entered amount.",
      image: shots.bills,
    },
    {
      decision: "Make verification a visible ladder",
      rationale: "People accept identity requests more readily when they can see the benefit. Tiers turn a compliance demand into a choice with a clear reward.",
      evidence: "Account Limits pairs each of three tiers with a transaction limit and a requirement, and marks the current tier.",
      image: shots.limits,
    },
    {
      decision: "Separate the transaction PIN from the password",
      rationale: "A second credential scoped to money movement adds protection at the point of risk without slowing down simply opening the app.",
      evidence: "Onboarding includes Create Transaction PIN, and Security lists Change Password and Change Transaction PIN separately.",
      image: shots.pin,
    },
    {
      decision: "Keep the palette calm and reserve bright color",
      rationale: "A restrained base makes status color meaningful. When most of the interface is quiet, a warning is noticed immediately.",
      evidence: "Olive carries buttons and the balance card, while orange and red appear on coin marks, tier badges and error text.",
      image: shots.home,
    },
  ],
  tradeoffs: [
    {
      chose: "A PIN to confirm transactions",
      over: "One-tap repeat payments",
      because: "In a wallet holding crypto, a small repeated cost in speed is a fair price for protection against irreversible mistakes.",
    },
    {
      chose: "A broad Home with balance, KYC and watchlist",
      over: "A single-purpose first screen",
      because: "One view serves both spenders and holders, though it asks the layout to work harder to keep the main actions dominant.",
    },
    {
      chose: "Tiered KYC after sign-up",
      over: "Full verification before entry",
      because: "People can see the product before sharing identity documents, at the cost of some prompts arriving later in their journey.",
    },
  ],
  measureNext: [
    {
      metric: "KYC completion by tier",
      why: "Shows whether the ladder motivates people or whether a particular requirement causes them to stop.",
      method: "Funnel from the Home prompt through each tier’s submission and approval.",
    },
    {
      metric: "Time to first transaction",
      why: "Tests whether onboarding and staged verification get people to real value quickly.",
      method: "Median time from account creation to first completed transaction, split by task type.",
    },
    {
      metric: "Failed and disputed transactions",
      why: "The clearest signal of whether error prevention is working where money is at stake.",
      method: "Rate per transaction type, with failure reasons and support contacts tagged.",
    },
    {
      metric: "Swap quote abandonment",
      why: "Reveals whether showing charges upfront builds confidence or exposes a pricing concern.",
      method: "Compare quotes viewed with swaps confirmed, segmented by asset and amount band.",
    },
  ],
};

const image = g("cover.webp");

const greatiby: Project = {
  slug: "greatiby",
  kind: "mobile",
  client: "GreatIBY",
  title: "GreatIBY Wallet App",
  category: "Mobile App Design",
  role: "UI/UX design",
  image,
  cover: {
    src: image,
    alt: "Three GreatIBY phone screens showing wallets, a currency swap and live rates on an olive background",
    tone: "dark",
    glow: "#7A8B76",
  },
  coverShowsBrand: false,
  stats: [
    { value: "3", label: "Wallet currencies" },
    { value: "3", label: "KYC tiers" },
    { value: "4", label: "Home actions" },
    { value: "4", label: "Airtime networks" },
  ],
  summary: "A multi-currency wallet that puts crypto and everyday naira payments in one calm, consistent app.",
  meta: [
    { label: "Industry", value: "Fintech, Digital Assets" },
    { label: "Platform", value: "iOS Mobile App" },
    { label: "Scope", value: "Product Strategy, UI/UX" },
    { label: "Currencies", value: "NGN, BTC, USDT" },
  ],
  ...legacyBlank(image),
  mobile: greatibyCase,
  retrospective,
};

export default greatiby;
