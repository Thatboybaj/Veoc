import { media } from "../site";
import { legacyBlank } from "./stub";
import type { MobileCase, Project, Retrospective } from "./types";

const a = (file: string) => media(`cases/letdem/${file}`);
const screen = (file: string, alt: string) => ({ src: a(`${file}.webp`), alt });

const shots = {
  welcome: screen("welcome", "LetDem welcome screen: a car in a parking garage with a route prompt and a Get Started button"),
  location: screen("location", "Location priming screen explaining why access is needed, with Enable Location and Not now"),
  mapDay: screen("map-day", "Map home in day mode with parking and event markers, a destination field, and Publish Space and Publish Event buttons"),
  mapNight: screen("map-night", "Map home in night mode with the same markers on a dark street map"),
  routeOverview: screen("route-overview", "Route overview with travel time, traffic level, arrival time and a Start Route button"),
  onRoute: screen("on-route", "Turn-by-turn navigation with a next-turn banner and a mute control"),
  speedLimit: screen("speed-limit", "Navigation with a speed limit warning banner"),
  radarAlert: screen("radar-alert", "Navigation with a nearby radar alert banner"),
  spaces: screen("spaces", "Nearby parking markers around the driver with a selected free space card and Navigate to Space button"),
  camera: screen("camera", "Camera view framing an empty parking bay, ready to capture"),
  publishDetails: screen("publish-details", "Publish Space form with the photo, detected location and four parking type options"),
  published: screen("published", "Confirmation that the parking space has been published"),
  eventType: screen("event-type", "Event type sheet with Police, Closed Road and Accident options over the map"),
  earnings: screen("earnings", "Earnings screen with wallet balance, withdraw action and transaction history"),
  contributions: screen("contributions", "Contributions list showing points earned for published spaces and events"),
};

/** Mobile app case study: screens chosen from the LetDem Figma file, with personal data excluded. */
const letdemCase: MobileCase = {
  accent: "#9d00ff",
  tint: "#f5e6ff",
  logo: a("logo.png"),
  heroScreens: [shots.onRoute, shots.mapDay, shots.camera],
  scope: {
    title: "The Scope",
    body: "LetDem turns the moment one driver leaves a parking space into useful information for the next. We designed the iOS app as one connected system: a live map, turn-by-turn routes, space publishing, community road alerts, car location, and a wallet for paid spaces, across 266 mobile frames in 42 flow groups.",
  },
  overview: [shots.mapDay, shots.spaces, shots.publishDetails, shots.onRoute, shots.earnings],
  problem: {
    label: "The Problem",
    title: "A parking exchange has to work from the driver’s seat.",
    body: "A space is only valuable for minutes, the people who need it are moving, and the person who can share it is about to drive away. The product has to make contributing almost effortless, keep attention on the road, and give two strangers enough confidence to exchange a space and, sometimes, money.",
  },
  process: {
    label: "Process",
    title: "From a street-level problem to a full product system.",
    body: "The file is organized around what a driver is trying to do at each moment, so the structure below follows those jobs rather than a feature list.",
    stages: [
      { name: "Framing", items: ["Two-sided exchange", "In-car constraints", "Trust and payment risk"] },
      { name: "UX Design", items: ["Three-tab structure", "Publish and reserve flows", "Route and alert logic"] },
      { name: "UI Design", items: ["Marker language", "Day and night maps", "Component system"] },
      { name: "Handoff", items: ["Wallet and payouts", "Notifications", "Account and recovery states"] },
    ],
  },
  research: {
    label: "User Research",
    title: "Two drivers, one space, a few minutes.",
    body: "These personas are design assumptions inferred from the screens. They describe who the flows appear to serve and what each person would need to believe before acting.",
    note: "Working assumptions, not interview findings",
    personas: [
      {
        name: "The Space Seeker",
        role: "Driving into a busy area",
        background: "Is already on the way, is short on time, and wants to know where to go before circling the block.",
        goals: ["See nearby options at a glance", "Tell free, zoned and accessible spaces apart", "Get directions without leaving the app"],
        frictions: ["Availability changes quickly", "Cannot study a screen while driving", "Unsure whether a shared space is still there"],
      },
      {
        name: "The Contributor",
        role: "About to leave a parking spot",
        background: "Is willing to help or earn from a space they are vacating, but will only do it if it takes moments.",
        goals: ["Publish a space in a few taps", "Earn points or payment for sharing", "See a record of what they contributed"],
        frictions: ["Little time before pulling away", "Forms feel like work for a small reward", "Needs confidence that payouts are reliable"],
      },
    ],
    insights: [
      { finding: "Assumption: contributors have only moments to act.", decision: "Publishing starts at the camera and ends after one type choice." },
      { finding: "Assumption: drivers can only glance at the screen.", decision: "Route guidance reduces to one banner and one instruction." },
      { finding: "Assumption: a shared space needs proof.", decision: "Each space carries a photo, a location and a parking type." },
    ],
  },
  appFlow: {
    label: "App Flow",
    title: "Two contributions, one live map.",
    body: "After a short sign-up and a location prompt, everything starts from the map. Drivers either take from it by finding a space or route, or add to it by publishing a space or road event.",
    entry: ["Welcome", "Sign up", "Allow location"],
    lanes: [
      { name: "Find", steps: ["Enter destination", "Review route", "Start navigation", "See nearby spaces", "Navigate to space"] },
      { name: "Contribute", steps: ["Tap publish", "Capture photo", "Confirm location", "Choose type", "Publish to map"] },
    ],
    hub: { title: "The live map", body: "Every published space and event becomes a marker for the next driver." },
    outcomes: [
      { title: "Parked", body: "The driver reaches the space, and the app can guide them back to their car later." },
      { title: "Rewarded", body: "Contributions add points to the driver’s activity history." },
      { title: "Paid", body: "Paid spaces move through the wallet, with orders, withdrawals and payouts." },
    ],
  },
  brand: {
    label: "Logo / App icon",
    title: "A wordmark with right of way.",
    body: "The LetDem wordmark is set in a single vivid purple that carries straight into the product’s primary actions and route line, so the brand and the next step are always the same color.",
  },
  pillars: {
    label: "Product Strategy",
    title: "Four decisions shaped every screen.",
    items: [
      { title: "Map first", body: "The map is home. Search and the two publish actions sit directly beneath it, one thumb away." },
      { title: "Camera first", body: "Publishing opens on the camera, so proof is captured before any form appears." },
      { title: "One glance per instruction", body: "In motion, the interface narrows to a single banner: the next turn, a limit or an alert." },
      { title: "Earn the ask", body: "Sign-up stays light. Identity and payout setup live in the wallet, where they matter to a driver who has earned." },
    ],
  },
  system: {
    colorsLabel: "Colors / Palette",
    colorsTitle: "Color that means something on a map.",
    colorsBody: "Primary 500 (#9D00FF) drives actions and the route line. Around it, marker colors separate parking types and orange is held back for hazards, so meaning survives a quick glance.",
    colors: [
      { name: "Primary 400", hex: "#B133FF" },
      { name: "Primary 200", hex: "#D899FF" },
      { name: "Primary 50", hex: "#F5E6FF" },
      { name: "Secondary", hex: "#FFD233" },
      { name: "Green 600", hex: "#1BA864" },
      { name: "Red 500", hex: "#FE4E1D" },
      { name: "Neutral 300", hex: "#8F9EA9" },
    ],
    typeLabel: "Typography / Fonts",
    typeFamily: "DM Sans",
    typeWeights: "Regular / Medium / Bold",
    typeBody: "A low-contrast geometric sans with open shapes, which holds up in short navigation messages and small map labels.",
    typeSpecimen: { src: a("type-headline.webp"), alt: "Find & Share Parking Spaces near you, set in DM Sans" },
  },
  flows: [
    {
      label: "Welcome / Permission",
      title: "Getting started",
      body: "The welcome screen shows the promise in context, with a route prompt over a parking garage. Location access gets its own screen with a plain reason and a way to decline, before the system prompt appears.",
      screens: [shots.welcome, shots.location, shots.mapDay],
    },
    {
      label: "Home / Day / Night",
      title: "A map for any hour",
      body: "Home keeps one question in view: what do you want to do? Day and night maps share the same marker language, so a driver does not relearn the interface after dark.",
      tone: "tint",
      screens: [shots.mapDay, shots.mapNight],
    },
    {
      label: "Route / Navigation / Alerts",
      title: "Eyes on the road",
      body: "A route overview gives time, traffic and arrival before the drive begins. Once moving, the screen reduces to the route and one banner at a time, with a mute control always in reach.",
      steps: ["Review route", "Next turn", "Live alert"],
      screens: [shots.routeOverview, shots.onRoute, shots.radarAlert],
    },
    {
      label: "Publish / Camera / Confirm",
      title: "Share a space in three steps",
      body: "The camera opens first because a photo is the fastest proof a space exists. The location is already filled in, leaving one decision: what kind of space is it?",
      tone: "tint",
      steps: ["Capture", "Choose type", "Published"],
      screens: [shots.camera, shots.publishDetails, shots.published],
    },
    {
      label: "Spaces / Community Events",
      title: "A map drivers keep current",
      body: "Nearby spaces appear around the driver with distance and type on a single card. Road events use the same quick pattern: choose police, closed road or accident, publish, and the next driver sees it.",
      screens: [shots.spaces, shots.eventType, shots.mapNight],
    },
    {
      label: "Earnings / Contributions",
      title: "Credit for showing up",
      body: "Contributions earn visible points, and paid spaces flow into a wallet with a clear transaction history. Both screens give a driver a reason to share the next space too.",
      tone: "tint",
      screens: [shots.earnings, shots.contributions],
    },
  ],
  closing: {
    title: "The next driver is the product.",
    body: "LetDem’s value depends on one person taking a few seconds to help someone they will never meet. Every decision in this design protects those seconds: a map that opens ready, a camera that replaces a form, and alerts that ask for a glance rather than attention.",
  },
};

const retrospective: Retrospective = {
  disclaimer:
    "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the shipped design. It does not report research findings or measured results.",
  basis: [
    "The LetDem Figma file: 266 mobile frames across 42 named flow groups",
    "The visible structure of the map, route, publish, wallet and contribution flows",
    "Established guidance on network effects, in-vehicle attention and permission requests",
  ],
  problem: {
    title: "A two-sided marketplace, used from a moving car.",
    body: "LetDem only works when drivers leaving a space tell drivers looking for one. That creates three linked problems. Cold start: an empty map gives seekers no reason to stay and contributors no audience. Distraction: the core audience is driving, so anything that demands reading or precise tapping is a safety issue as well as a usability one. Trust: a shared space may be gone on arrival, and paid spaces ask strangers to exchange money. A senior team would treat these as one system, because a fix for any one of them can easily worsen another.",
  },
  whyItMattered: {
    body: "Parking information decays within minutes, so the product lives or dies on how cheaply fresh information can be contributed and how safely it can be consumed.",
    stakes: [
      "Without steady contributions, the map goes stale and seekers stop opening it",
      "An interface that competes for attention creates real risk on the road",
      "One failed exchange or unclear payout can end a driver’s willingness to participate",
    ],
  },
  approach: {
    title: "Make contributing cheap and consuming glanceable.",
    body: "The design treats every published space as the unit of value, then removes effort on both sides of it.",
    steps: [
      { name: "Center the map", body: "Make the shared map the home screen, so every session starts at the place where contributions become visible." },
      { name: "Compress publishing", body: "Replace a listing form with capture, one type choice and a confirmation." },
      { name: "Reduce the drive", body: "Limit in-motion UI to the route and one message at a time, with sound controllable." },
      { name: "Widen the contribution", body: "Let drivers add road events as well as spaces, giving them more reasons to keep the map useful." },
      { name: "Defer the heavy asks", body: "Hold identity and payout setup until a driver has a reason to complete them." },
    ],
  },
  principles: [
    {
      name: "Contribution loops",
      source: "Network effects",
      application: "Publishing feeds the map, the map attracts drivers, and points and earnings acknowledge the person who contributed.",
    },
    {
      name: "Glanceable interaction",
      source: "In-vehicle attention guidance",
      application: "Navigation banners carry one short instruction with a strong icon, so a driver can read them in a brief look.",
    },
    {
      name: "Permission priming",
      source: "Mobile permission patterns",
      application: "A dedicated screen explains why location is needed before the operating system asks.",
    },
    {
      name: "Progressive disclosure",
      source: "Interaction design",
      application: "Sign-up asks only for account basics, while identity and payout details sit in later wallet flows.",
    },
  ],
  decisions: [
    {
      decision: "Put both publish actions on the home screen",
      rationale: "Contribution is the scarce behavior, so it deserves the same prominence as search rather than a place in a menu.",
      evidence: "Publish Space and Publish Event sit directly below the destination field on the map home.",
      image: shots.mapDay,
    },
    {
      decision: "Start publishing at the camera",
      rationale: "A photo is quicker than a description and gives the next driver something concrete to trust.",
      evidence: "The publish flow opens on a full-screen camera, then shows the photo above the location and type options.",
      image: shots.publishDetails,
    },
    {
      decision: "Show one in-motion message at a time",
      rationale: "Stacked alerts would force a driver to read and prioritize while moving.",
      evidence: "Turn, speed limit and radar states each use a single top banner over the same route view.",
      image: shots.speedLimit,
    },
    {
      decision: "Give markers a consistent meaning",
      rationale: "Color and shape let drivers separate parking types from hazards without reading a label.",
      evidence: "Free, blue zone, green zone and accessible spaces use distinct pins, while road events use orange markers.",
      image: shots.mapNight,
    },
    {
      decision: "Make contribution visible as credit",
      rationale: "People are more likely to repeat a small favor when it is acknowledged.",
      evidence: "The Contributions list records each published space and event with the points it earned.",
      image: shots.contributions,
    },
  ],
  tradeoffs: [
    {
      chose: "Fast publishing with a photo and a type",
      over: "Stronger verification before a space goes live",
      because: "Speed protects the supply of fresh spaces. The cost is that accuracy has to be managed after publishing.",
    },
    {
      chose: "Deferring identity and payout setup",
      over: "Collecting everything at sign-up",
      because: "It keeps the first session light, while accepting some friction at the moment a driver first withdraws.",
    },
    {
      chose: "A minimal navigation view",
      over: "Showing more nearby context while driving",
      because: "Attention on the road outweighs information density during a drive.",
    },
  ],
  measureNext: [
    {
      metric: "Time to publish",
      why: "It tests whether contributing is truly cheap enough to do while leaving a space.",
      method: "Time from tapping Publish Space to the confirmation screen.",
    },
    {
      metric: "Published-to-reserved match rate",
      why: "It shows whether supply meets demand in the same place and time window.",
      method: "Share of published spaces that a second driver navigates to or reserves, by area.",
    },
    {
      metric: "Repeat contributions",
      why: "Network effects depend on drivers contributing again, rather than once.",
      method: "Cohort view of drivers who publish a second space or event within a set period.",
    },
    {
      metric: "Space accuracy reports",
      why: "It reveals what fast publishing costs in trust.",
      method: "Track arrivals where the driver reports the space as taken or incorrect.",
    },
    {
      metric: "Payout setup completion",
      why: "It tests whether deferring identity checks creates a drop-off at withdrawal.",
      method: "Funnel from first earning through identity upload to first successful withdrawal.",
    },
  ],
};

const cover = a("cover.webp");

const letdem: Project = {
  slug: "letdem",
  kind: "mobile",
  client: "LetDem",
  title: "LetDem Parking App",
  category: "Mobile App Design",
  role: "UI/UX design",
  image: cover,
  cover: {
    src: cover,
    alt: "Three LetDem phone screens showing turn-by-turn navigation, the parking map and the publish camera on a purple background",
    tone: "dark",
    glow: "#9d00ff",
  },
  coverShowsBrand: false,
  stats: [
    { value: "266", label: "Mobile frames" },
    { value: "42", label: "Flow groups" },
    { value: "3", label: "Main tabs" },
    { value: "3", label: "Steps to publish" },
  ],
  summary: "A community parking and navigation app where drivers share spaces and road alerts in real time.",
  meta: [
    { label: "Industry", value: "Mobility, Parking" },
    { label: "Platform", value: "iOS App" },
    { label: "Scope", value: "UI/UX Design" },
    { label: "Market", value: "Madrid, Spain" },
  ],
  ...legacyBlank(cover),
  mobile: letdemCase,
  retrospective,
};

export default letdem;
