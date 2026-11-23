import { media } from "../site";
import { legacyBlank } from "./stub";
import type { ProductCase, Project, Retrospective } from "./types";

const p = (file: string) => media(`cases/scaleon/masked/${file}.webp`);

const img = {
  dashboard: { src: p("dashboard"), alt: "Scaleon dashboard with quick actions, campaign metrics, AI recommendations and recent enrichments" },
  leads: { src: p("leads"), alt: "Scaleon lead list with filters for industry, title, size, tech, signals, engagement and verification" },
  profile: { src: p("lead-profile"), alt: "Lead profile modal with company details, tech stack, buying signals, engagement markers and trigger events" },
  citations: { src: p("citations"), alt: "Citations panel showing the source, last verified date and confidence bar for each lead data point" },
  segmentation: { src: p("segmentation"), alt: "Segment builder combining industry and company size rules, with a clear no-match result" },
  insights: { src: p("ai-insights"), alt: "AI Insights screen with enriched lead data, tone-based talking points and personalized openers" },
  variations: { src: p("variations"), alt: "Three message variations side by side with rewrite options, feedback and an A/B test action" },
  onboarding: { src: p("onboarding"), alt: "Onboarding step previewing three AI-generated first messages before a campaign is created" },
  sequence: { src: p("sequence-branching"), alt: "Sequence builder with email, LinkedIn and SMS steps, send windows and branching rules" },
  history: { src: p("template-history"), alt: "Email template with a version history timeline and restore controls" },
  client: { src: p("client-overview"), alt: "Client overview with outreach metrics, team members and an activity log" },
  performance: { src: p("campaign-performance"), alt: "Campaign performance view with channel engagement by step and recent replies" },
  mobileDashboard: { src: p("mobile-dashboard"), alt: "Scaleon dashboard on mobile with stacked quick actions and campaign metrics" },
  mobileLeads: { src: p("mobile-leads"), alt: "Scaleon lead list on mobile with filter chips above a condensed table" },
};

const scaleonCase: ProductCase = {
  accent: "#094546",
  tint: "#ebf8f3",
  deep: "#062f30",
  on: "paper",
  tagline: "One workspace for finding, researching and contacting leads across every client",
  hero: img.dashboard,
  about: {
    label: "About Project",
    body: "Scaleon is a desktop and mobile product for teams running AI-assisted outreach, including agencies working across several client accounts. It brings lead data, enrichment, personalization, multichannel sequences, call scripts and reporting into one workspace.",
  },
  facts: [
    { value: "10", label: "Product modules" },
    { value: "4", label: "Sequence channels" },
    { value: "150+", label: "Desktop frames" },
    { value: "120+", label: "Mobile frames" },
  ],
  modules: {
    label: "Modules",
    title: "The whole outreach job, in the order it happens",
    body: "The navigation follows the work itself: build the list, understand each lead, write the message, launch the sequence, then review what happened for each client.",
    items: [
      { name: "Leads", body: "Filter, import, segment and export contact lists." },
      { name: "Campaigns", body: "Track active and draft campaigns by timeline, leads and performance." },
      { name: "Enrichment", body: "Queue, verify and append lead data with visible progress." },
      { name: "AI Personalization", body: "Generate talking points, openers and copy variations by tone." },
      { name: "Sequences", body: "Build multichannel steps with delays, send windows and branches." },
      { name: "Templates", body: "Reuse, lock and restore approved messages through version history." },
      { name: "Clients", body: "Switch workspaces and review each client’s activity." },
      { name: "Team", body: "Manage members, roles, invites and bulk actions." },
      { name: "Reports", body: "Compare engagement across outreach steps and campaigns." },
      { name: "Settings", body: "Control profile, integrations, notifications, branding and billing." },
    ],
  },
  process: {
    label: "Process",
    title: "How a senior team would shape it",
    body: "Each stage reduces one risk in a product that writes and sends messages on a team’s behalf.",
    stages: [
      { name: "Discovery", items: ["Agency workflow map", "Roles and permissions", "Data trust risks"] },
      { name: "Structure", items: ["Module architecture", "Client switching", "Task-based navigation"] },
      { name: "Product Design", items: ["Core flows", "AI review patterns", "Sequence builder"] },
      { name: "Hardening", items: ["Empty and error states", "Mobile layouts", "Design system"] },
    ],
  },
  flows: [
    {
      label: "Lead Intelligence",
      title: "Make every data point checkable",
      body: "AI outreach is only as good as the data behind it. Filters narrow the list, the profile gathers signals in one place, and citations show where each detail came from, when it was verified and how confident the system is.",
      steps: ["Filter the list", "Open the profile", "Check the source", "Save a segment"],
      desktop: [img.leads, img.profile, img.citations, img.segmentation],
      mobile: [img.mobileLeads],
    },
    {
      label: "AI Personalization",
      title: "Keep a person in the editing seat",
      body: "Scaleon presents AI output as options to compare. Tone controls, side-by-side variations and quick rewrites let a user steer the message, and the first version appears during onboarding so the product proves its value early.",
      steps: ["Pick a lead", "Set the tone", "Compare variations", "Approve or rewrite"],
      desktop: [img.insights, img.variations, img.onboarding],
    },
    {
      label: "Sequences",
      title: "Turn a message into a controlled system",
      body: "A vertical builder shows channels, delays and branching rules at a glance. Version history keeps shared templates recoverable when several people edit them.",
      steps: ["Add channel steps", "Set send windows", "Define branches", "Launch the sequence"],
      desktop: [img.sequence, img.history],
    },
    {
      label: "Client Operations",
      title: "One view for each account",
      body: "Agencies need to move between clients without losing context. Client overviews combine metrics, people and activity, while campaign views connect step-level engagement to the replies that need attention.",
      steps: ["Switch client", "Review activity", "Open a campaign", "Answer replies"],
      desktop: [img.client, img.performance],
    },
  ],
  states: {
    label: "System States",
    title: "Designed for when things go wrong",
    body: "Enrichment and sending depend on outside data and services. The file plans for waiting, missing data and failure, so users always know what happened and what to do next.",
    items: [
      { name: "Enrichment failed", image: { src: p("state-failed"), alt: "Enrichment stepper stopped at verification with a retry action" } },
      { name: "Campaign error", image: { src: p("state-error"), alt: "Campaign list error message with a retry action" } },
      { name: "No segment match", image: { src: p("segmentation"), alt: "Segment builder with a clear message that no leads match the filter" } },
    ],
  },
  system: {
    label: "Design System",
    title: "Calm surfaces for dense work",
    colors: [
      { name: "Primary", hex: "#094546", note: "Brand and navigation" },
      { name: "Nav Deep", hex: "#0E3031", note: "Collapsed navigation" },
      { name: "Success 50", hex: "#EBF8F3", note: "Positive status" },
      { name: "Text Secondary", hex: "#404040", note: "Supporting copy" },
    ],
    typeFamily: "Neue Montreal",
    typeNote: "One neutral grotesk, in regular and medium weights with tight tracking, keeps tables, forms and generated copy readable across a data-heavy interface.",
  },
  responsive: {
    label: "Responsive",
    title: "The same system on a smaller screen",
    body: "Mobile layouts stack metrics, convert filters into chips and condense tables, so a user can check progress and act on leads away from a desk.",
    pairs: [
      { desktop: img.dashboard, mobile: img.mobileDashboard },
      { desktop: img.leads, mobile: img.mobileLeads },
    ],
  },
  closing: {
    title: "Building a product your team has to trust?",
    body: "We design complex workflows so people can see what the system did, why it did it and how to take back control.",
  },
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the Figma file. It does not report research findings or measured results. Names, messages and metrics in the screens are sample interface data, and personal details have been masked.",
  basis: [
    "The Scaleon Figma file and its module structure",
    "Desktop and mobile frames across the core product flows",
    "The empty, loading, error and permission states in the file",
    "The file’s color and type variables",
  ],
  problem: {
    title: "Making automated outreach accountable",
    body: "Outreach teams often split their work across list builders, enrichment tools, writing assistants, sequencers, dialers and spreadsheets. For an agency, that fragmentation repeats for every client. AI can compress the work, but it adds a new risk: a confident message built on stale or wrong data can go out at scale under a client’s name. The product had to unify the workflow while keeping data sources, generated copy, sending rules and client boundaries visible enough for a team to trust it.",
  },
  whyItMattered: {
    body: "In outreach, mistakes leave the building. A weak interface can damage a sender’s reputation or a client relationship before anyone notices.",
    stakes: [
      "Unverified data can turn personalization into a visible error",
      "Working in the wrong client workspace carries real commercial risk",
      "Unclear automation rules can send the wrong message at the wrong time",
      "Shared templates need a recovery path when several people edit them",
    ],
  },
  approach: {
    title: "Automate the work, expose the decisions",
    body: "A senior team would let AI do the repetitive work while placing a clear human checkpoint at each moment with external consequences.",
    steps: [
      { name: "Map the job", body: "Organize modules around the real sequence from list to reply." },
      { name: "Prove the data", body: "Attach source, freshness and confidence to enriched fields." },
      { name: "Offer, then approve", body: "Present AI output as editable options before anything enters a sequence." },
      { name: "Make rules visible", body: "Show delays, send windows and branches directly in the builder." },
      { name: "Design for failure", body: "Give waiting, empty and failed states a clear explanation and next step." },
    ],
  },
  principles: [
    { name: "Visibility of system status", source: "Nielsen’s heuristics", application: "Staged enrichment progress shows exactly where a long-running job has reached." },
    { name: "User control and freedom", source: "Nielsen’s heuristics", application: "Rewrite controls and version restore keep AI and team edits reversible." },
    { name: "Recognition over recall", source: "Nielsen’s heuristics", application: "Variables, tones and channel steps are visible choices instead of syntax to remember." },
    { name: "Progressive disclosure", application: "The lead table stays scannable, while signals and citations open only when a user needs them." },
  ],
  decisions: [
    {
      decision: "Give enriched data a citation trail",
      rationale: "People will only send AI-informed messages when they can check the facts behind them.",
      evidence: "The Citations panel lists source, last verified date, link and a confidence bar per data point.",
      image: img.citations,
    },
    {
      decision: "Show AI copy as parallel variations",
      rationale: "Comparison invites judgment and makes it harder to accept a single output by default.",
      evidence: "Message Variations places three drafts side by side with rewrite options and feedback.",
      image: img.variations,
    },
    {
      decision: "Expose sequence logic on the canvas",
      rationale: "Automation is safer when its timing and exit conditions can be reviewed at a glance.",
      evidence: "The builder shows channel steps and delays beside send windows and branching rules.",
      image: img.sequence,
    },
    {
      decision: "Treat template edits as recoverable history",
      rationale: "Shared messaging needs accountability once a whole team depends on it.",
      evidence: "The template view includes a version timeline with restore actions.",
      image: img.history,
    },
    {
      decision: "Deliver a first draft during onboarding",
      rationale: "Seeing relevant output early shortens the distance between setup and perceived value.",
      evidence: "The final onboarding step previews generated variations before creating a campaign.",
      image: img.onboarding,
    },
  ],
  tradeoffs: [
    {
      chose: "One integrated workspace",
      over: "A narrower tool that plugs into an existing stack",
      because: "It preserves context across the workflow, at the cost of a broader product surface to learn and maintain.",
    },
    {
      chose: "Human review before sending",
      over: "Fully autonomous outreach",
      because: "It adds a step, but protects sender reputation and client trust where errors are public.",
    },
    {
      chose: "A dense, table-led interface",
      over: "A simplified card layout",
      because: "Operators need to compare many records quickly, although new users face a steeper first view.",
    },
  ],
  measureNext: [
    { metric: "Time to first approved sequence", why: "Tests whether onboarding reaches real value quickly.", method: "Measure from workspace creation to first launched sequence." },
    { metric: "AI edit rate", why: "Shows how often generated copy is usable as written.", method: "Compare generated and sent text by tone and message type." },
    { metric: "Citation opens before send", why: "Indicates whether users rely on the trust layer.", method: "Log citation views on leads later added to a sequence." },
    { metric: "Enrichment failure recovery", why: "Reveals whether failure states lead to a useful next action.", method: "Track retries and completions after a failed enrichment." },
    { metric: "Wrong-workspace corrections", why: "Measures the risk in multi-client switching.", method: "Log immediate client switches followed by undone actions." },
  ],
};

const scaleon: Project = {
  slug: "scaleon",
  kind: "product",
  client: "Scaleon",
  title: "AI Outreach Across Every Client, in One Workspace",
  category: "Product Design",
  image: p("cover"),
  coverShowsBrand: true,
  stats: [
    { value: "10", label: "Product modules" },
    { value: "4", label: "Sequence channels" },
    { value: "150+", label: "Desktop frames" },
    { value: "120+", label: "Mobile frames" },
  ],
  summary: "A desktop and mobile product that unifies lead research, AI personalization, multichannel sequences and client reporting.",
  role: "UI/UX design",
  meta: [
    { label: "Client", value: "Scaleon" },
    { label: "Industry", value: "B2B Sales Software" },
    { label: "Role", value: "UI/UX design" },
    { label: "Platform", value: "Web and mobile" },
  ],
  ...legacyBlank(p("dashboard")),
  product: scaleonCase,
  retrospective,
  cover: {
    src: p("cover"),
    alt: "Scaleon dashboard on a deep green background",
    tone: "dark",
    glow: "#17795f",
  },
};

export default scaleon;
