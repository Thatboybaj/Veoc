import { media } from "./site";

export type ProjectStat = { value: string; label: string };
export type ProjectImage = { src: string; alt: string };
export type ProjectMetricIcon = "scope" | "cadence" | "output" | "team";
/** Counted-up scope figure on the detail page: prefix + value + suffix, e.g. 40 + */
export type ProjectMetric = {
  icon: ProjectMetricIcon;
  prefix: string;
  value: number;
  suffix: string;
  label: string;
  body: string;
};
export type Project = {
  slug: string;
  /** Anonymised client type, e.g. “B2B SaaS, Series A”. Shown where a client logo would sit. */
  client: string;
  title: string;
  /** Service type */
  category: string;
  /** Optional white logo, 512 × 154. Unused while engagements are anonymised. */
  logo?: string;
  image: string;
  /** Short scope figures shown on the cards */
  stats: ProjectStat[];
  /** One-line description under the detail-page title */
  summary: string;
  /** Industry / timeline / platform / engagement */
  meta: { label: string; value: string }[];
  /** Scope, cadence and deliverables. Not outcomes. */
  metrics: ProjectMetric[];
  /** A Veoc Tech working principle for this engagement type, not a client testimonial */
  quote: { text: string; author: string; role: string };
  challenge: string;
  /** Two square-ish tiles followed by one wide image */
  gallery: ProjectImage[];
  /** Two columns of body copy */
  approach: string[];
  feature: ProjectImage;
  highlights: string[];
  outcome: { statement: string; body: string };
  closing: ProjectImage[];
};

/** Copy for the projects index and the shared parts of the detail template. */
export const projectsPage = {
  title: "Our Works",
  description:
    "How Veoc Tech engagements run: website audits, SEO and AEO programs, retention UI/UX, internal tools and product launch rollouts for software companies.",
  hero: media("0jQkflIbESW6vSDWyZnlBEqzAo.jpg"),
  resultsHeading: "Scope",
  highlightsHeading: "How we work",
  moreTitle: "More Work",
};

export const projects: Project[] = [
  {
    slug: "website-conversion-audit",
    client: "B2B SaaS, Series A",
    title: "Website Conversion Audit",
    category: "Website Audit",
    image: media("sZxYLpvH56E3RznKPcnAPYlPvo.jpg"),
    stats: [
      {
        value: "40+",
        label: "Pages audited"
      },
      {
        value: "2 wk",
        label: "Turnaround"
      },
      {
        value: "25+",
        label: "Ranked findings"
      },
      {
        value: "4",
        label: "Disciplines"
      }
    ],
    summary: "A page-by-page review of a live SaaS website that ends in a ranked list of fixes the team can ship.",
    meta: [
      {
        label: "Industry",
        value: "B2B SaaS"
      },
      {
        label: "Timeline",
        value: "2 Weeks"
      },
      {
        label: "Platform",
        value: "Marketing Website"
      },
      {
        label: "Engagement",
        value: "One-off project"
      }
    ],
    metrics: [
      {
        icon: "scope",
        prefix: "",
        value: 40,
        suffix: "+",
        label: "Pages audited",
        body: "Every template and key page is reviewed: home, pricing, product, comparison, signup and docs entry points."
      },
      {
        icon: "cadence",
        prefix: "",
        value: 2,
        suffix: " wk",
        label: "Turnaround",
        body: "One week of review and analysis, one week to write up, prioritize and walk the team through the findings."
      },
      {
        icon: "output",
        prefix: "",
        value: 25,
        suffix: "+",
        label: "Ranked findings",
        body: "Each finding is scored by expected impact and effort, with annotated screenshots and a recommended fix."
      },
      {
        icon: "team",
        prefix: "",
        value: 4,
        suffix: "",
        label: "Disciplines",
        body: "Design engineering, brand design, search and project management review the same pages from their own angle."
      }
    ],
    quote: {
      text: "An audit is only useful if someone can act on it on Monday. We write every finding as a change a developer could pick up, with the reason it matters and what to measure after.",
      author: "Veoc Tech",
      role: "Design Engineering"
    },
    challenge: "Most live software companies know their website underperforms but cannot say exactly where. Traffic arrives, some of it converts, and the reasons stay vague. This engagement starts by reading the site the way a buyer does, then the way a search crawler does, then the way an engineer does. We map each page to the job it has in the funnel, check whether the message, layout and performance support that job, and note every place a visitor has to work harder than they should to take the next step.",
    gallery: [
      {
        src: media("UNV3FJuJ7cR6G2cJF6WkZu3s2K0.jpg"),
        alt: "Annotated landing page wireframe on a dark desk monitor"
      },
      {
        src: media("pquM34ztB7E9u6Ai2dPof99Q87w.jpg"),
        alt: "Funnel diagram with drop-off points marked on a whiteboard"
      },
      {
        src: media("cp2EZlYQ3UIQaOwrfuuhXrI298.jpg"),
        alt: "Wide view of a spreadsheet of audit findings sorted by impact and effort"
      }
    ],
    approach: [
      "The first week is review. We walk the main journeys from first visit to signup or demo request, on desktop and mobile, and record where the page loses clarity or momentum. Alongside that we check the technical layer: load performance, layout shift, heading structure, metadata, internal linking and how the site reads to search and answer engines. Analytics and session recordings, where the client can share them, tell us which problems are common and which are edge cases. Brand designers look at consistency and hierarchy while design engineers look at what the code is actually doing, so a finding like “the hero is slow” arrives with its cause attached.",
      "The second week is turning observations into decisions. Each finding gets a short description, an annotated screenshot, an impact and effort score, and a recommended fix written specifically enough to become a ticket. We group them into quick wins, structural changes and items that need a test before anyone commits. The deliverable is a document and a walkthrough call with the people who will do the work. Some clients take the list and ship it themselves; others ask us to implement the first batch. Either way the audit is written to stand on its own."
    ],
    feature: {
      src: media("UZ00hcxiHyjCdvBXIRv12krO0M.jpg"),
      alt: "Full-width pricing page mockup with numbered audit annotations"
    },
    highlights: [
      "Every page is judged against one question: what should a visitor do next, and does the page make that obvious? Findings that don’t answer it are left out.",
      "Design and code are reviewed together. A layout problem and the performance issue behind it are reported as one finding with one fix.",
      "Findings are ranked by impact and effort, not listed in the order we found them. The first page of the report is the shortlist.",
      "Recommendations are written as tickets. Each one says what to change, where, why it matters and what to measure once it ships."
    ],
    outcome: {
      statement: "The team leaves with a ranked backlog instead of a general sense that the site could be better. They know which five changes to make first, which ones need a test, and which long-standing debates the evidence has settled. Nothing in the report depends on us to carry out.",
      body: "An audit is the usual starting point for a longer engagement, but it is scoped to be useful without one. The document includes the reasoning behind each recommendation so the team can apply the same thinking to pages we did not cover and to pages they build later. Where the findings point to something larger, such as unclear positioning or a signup flow that needs redesigning, we say so plainly and outline what that work would involve. The figures on this page describe a typical scope for a mid-sized SaaS marketing site; a larger site or a product audit changes the page count and the timeline, not the method."
    },
    closing: [
      {
        src: media("eMzyhpdgVN6qrbIlRCssUI4o.jpg"),
        alt: "Mobile and desktop versions of a signup page side by side with spacing notes"
      },
      {
        src: media("d4zuS1IxU1tTpufFiSUqZLYmRQA.jpg"),
        alt: "Printed audit report open to a prioritized list of fixes"
      }
    ]
  },
  {
    slug: "seo-aeo-demand-program",
    client: "Developer-tools SaaS, Series B",
    title: "SEO & AEO Demand Program",
    category: "SEO & AEO",
    image: media("4GMiBYbu9SI4dXo9ENcqlNA.jpg"),
    stats: [
      {
        value: "12 wk",
        label: "First cycle"
      },
      {
        value: "8",
        label: "Pages / month"
      },
      {
        value: "60+",
        label: "Queries tracked"
      },
      {
        value: "2",
        label: "Search surfaces"
      }
    ],
    summary: "An ongoing program that builds demand through search engines and answer engines, one publishing cycle at a time.",
    meta: [
      {
        label: "Industry",
        value: "Developer Tools"
      },
      {
        label: "Timeline",
        value: "Quarterly Cycles"
      },
      {
        label: "Platform",
        value: "Website & Docs"
      },
      {
        label: "Engagement",
        value: "Retainer"
      }
    ],
    metrics: [
      {
        icon: "cadence",
        prefix: "",
        value: 12,
        suffix: " wk",
        label: "First cycle",
        body: "The opening quarter covers technical fixes, the topic map and the first set of published pages and updates."
      },
      {
        icon: "output",
        prefix: "",
        value: 8,
        suffix: "",
        label: "Pages per month",
        body: "A mix of new pages and rewrites of existing ones, each built and shipped by design engineers, not handed over as drafts."
      },
      {
        icon: "scope",
        prefix: "",
        value: 60,
        suffix: "+",
        label: "Queries tracked",
        body: "A fixed set of search queries and answer-engine prompts is checked on a schedule so changes are visible."
      },
      {
        icon: "team",
        prefix: "",
        value: 2,
        suffix: "",
        label: "Search surfaces",
        body: "Classic search results and AI answer engines are planned for together, since one page has to serve both."
      }
    ],
    quote: {
      text: "Search and answer engines reward the same thing: a page that answers a real question clearly and can be trusted. We start from the questions buyers ask and build the pages that deserve to be cited.",
      author: "Veoc Tech",
      role: "SEO & AEO"
    },
    challenge: "Software companies often have a capable product and a website that explains it only to people who already know what it is. Demand from search goes to competitors with thinner products and better pages, and AI answer engines repeat whatever those pages say. This engagement begins by listing the questions a buyer asks before they know the product’s name, then checking what currently answers them. The gap between those two lists, more than a keyword volume report, sets the plan for the first quarter.",
    gallery: [
      {
        src: media("imunCWYXtyK7SBq21Kb23SkaM.jpg"),
        alt: "Topic map of buyer questions grouped into clusters on a dark screen"
      },
      {
        src: media("cp2EZlYQ3UIQaOwrfuuhXrI298.jpg"),
        alt: "AI answer engine response citing a product comparison page"
      },
      {
        src: media("XvWrfSfjUlZdDOxgmjNz9Wsqf5o.jpg"),
        alt: "Wide editorial calendar showing a quarter of planned pages and updates"
      }
    ],
    approach: [
      "The first weeks go to the foundation. We fix what stops good pages from being found: crawl and indexing problems, slow templates, missing structured data, thin or duplicated pages and internal links that lead nowhere useful. In parallel we build a topic map from sales calls, support threads, community posts and competitor pages, grouped by the stage of the buying decision each question belongs to. That map becomes the publishing plan. Each planned page has a stated purpose, a primary question it answers and a clear next step for the reader.",
      "From there the program runs on a monthly rhythm. We write, design and ship a set of pages, update older ones that have drifted, and review the tracked queries and prompts to see what moved. For answer engines we pay attention to how a page states facts: direct answers near the top, consistent naming, comparison tables, and claims a model can quote without guessing. Each quarter ends with a review of what was shipped and what the data suggests, and the next quarter’s plan is adjusted accordingly."
    ],
    feature: {
      src: media("6UZ4yPZS2E3Li35ELCGacnTYWY.jpg"),
      alt: "Full-width search results page beside the matching product guide layout"
    },
    highlights: [
      "Topics come from buyer questions found in sales calls, support threads and communities. Keyword tools are used to size them, not to invent them.",
      "Technical fixes ship before new content. There is little point publishing pages that load slowly or cannot be indexed.",
      "Pages are built for citation: direct answers, consistent terms and structured data that both crawlers and answer engines can read.",
      "A fixed set of queries and prompts is reviewed every month, so the plan changes in response to evidence and not to opinion."
    ],
    outcome: {
      statement: "The program gives the company a steady publishing rhythm and a clear view of where it appears in search and in AI answers. Each quarter adds pages built to last, and each review turns what was learned into the next plan. The work compounds because nothing is published once and forgotten.",
      body: "This runs as a retainer because search rewards consistency more than bursts. The team gets a named project manager, a shared plan for the quarter and a monthly review that shows what shipped and what the tracked queries are doing. Because design engineers build the pages, content does not wait in a queue for development, and improvements to templates benefit every page at once. The figures on this page describe a typical cadence for a company with an existing site and docs; the mix of new pages, rewrites and technical work shifts from quarter to quarter depending on what the reviews show."
    },
    closing: [
      {
        src: media("t0QmrglX7KgGlAHnD5GGyuUIbro.jpg"),
        alt: "Structured data markup next to the rendered article it describes"
      },
      {
        src: media("cp6MYA258aPgidrgifHv9i8L7KE.jpg"),
        alt: "Monthly review document listing shipped pages and tracked queries"
      }
    ]
  },
  {
    slug: "retention-ux-rework",
    client: "Product-led SaaS, live product",
    title: "Retention UX Rework",
    category: "Product UI/UX",
    image: media("0g3E5eja3ueYAXkITtsy9quyYo.jpg"),
    stats: [
      {
        value: "5",
        label: "Core flows"
      },
      {
        value: "8 wk",
        label: "Timeline"
      },
      {
        value: "10",
        label: "User sessions"
      },
      {
        value: "3",
        label: "Release phases"
      }
    ],
    summary: "A rework of the flows people use every day in a live SaaS product, designed and built to ship in phases.",
    meta: [
      {
        label: "Industry",
        value: "Product-led SaaS"
      },
      {
        label: "Timeline",
        value: "8 Weeks"
      },
      {
        label: "Platform",
        value: "Web App"
      },
      {
        label: "Engagement",
        value: "One-off project"
      }
    ],
    metrics: [
      {
        icon: "scope",
        prefix: "",
        value: 5,
        suffix: "",
        label: "Core flows",
        body: "Onboarding, the first key action, the daily view, settings and upgrade are the usual candidates for rework."
      },
      {
        icon: "cadence",
        prefix: "",
        value: 8,
        suffix: " wk",
        label: "Timeline",
        body: "Two weeks of research and audit, four of design and build, two for phased release and follow-up fixes."
      },
      {
        icon: "team",
        prefix: "",
        value: 10,
        suffix: "",
        label: "User sessions",
        body: "Recorded sessions and short interviews with current users ground the audit in what people actually do."
      },
      {
        icon: "output",
        prefix: "",
        value: 3,
        suffix: "",
        label: "Release phases",
        body: "Changes ship in three batches behind flags so each one can be checked before the next goes out."
      }
    ],
    quote: {
      text: "People rarely leave a product over one bad screen. They leave after a hundred small moments of friction. Retention work means finding those moments in the flows people use daily and removing them.",
      author: "Veoc Tech",
      role: "Product Design"
    },
    challenge: "A product that is already live carries its history in the interface: features added at different times, patterns that almost match, an onboarding flow written for an earlier version. New users get lost before they reach the part that makes the product worth keeping. This engagement starts with a user experience audit of the existing product. We trace the path from signup to the first useful result, watch how current users move through their regular tasks, and mark each point where the interface asks for more effort than the task deserves.",
    gallery: [
      {
        src: media("EjeQMWXEeTI99jEBOmESbMHUr4.jpg"),
        alt: "Onboarding flow mapped as connected screens with friction points flagged"
      },
      {
        src: media("0L6Fad5hZHnkJ6YROeIoeOM9k.jpg"),
        alt: "Before and after of a product dashboard with simplified navigation"
      },
      {
        src: media("gO7oqH62CdjjxnyUBSU5GJTvFnk.jpg"),
        alt: "Wide view of a component library with buttons, forms and empty states"
      }
    ],
    approach: [
      "We work inside the product’s constraints instead of proposing a redesign that would take a year to build. After the audit, we agree with the product team on a short list of flows where friction is highest and the fix is within reach. Each flow is redesigned around the task it serves: fewer steps, clearer defaults, better empty and error states, and wording that says what will happen. Design engineers prototype in code against the real component library, so what gets reviewed is close to what will ship and edge cases show up early. Where patterns have drifted apart, we consolidate them into shared components as we go.",
      "Release is planned from the start. Changes are grouped into phases, shipped behind feature flags and checked against agreed product metrics before the next phase goes out. We either build in the client’s codebase alongside their engineers or hand over production-ready components and specs, depending on how the team prefers to work. Each phase closes with a short review of what the data and support inbox are saying, and anything that needs adjusting is fixed before moving on. The final handover covers the updated components, the reasoning behind each change and a list of what we would look at next."
    ],
    feature: {
      src: media("QqYLnwkJ5QoFQX1B8sqqvDmywrs.jpg"),
      alt: "Full-width product screen showing a redesigned first-run checklist"
    },
    highlights: [
      "The audit covers the product as it is used, through recorded sessions and interviews, not as it was specified.",
      "Scope is a short list of high-traffic flows. Reworking five flows properly does more than restyling fifty screens.",
      "Prototypes are built in code with the real component library, so reviews happen on something close to the shipped result.",
      "Changes go out in phases behind flags, with product metrics agreed beforehand and checked after each release."
    ],
    outcome: {
      statement: "The product team ends the engagement with reworked core flows in production, a tidier component library and a clear record of why each change was made. The interface asks less of the people using it, and the team has a method for finding the next round of friction themselves.",
      body: "Retention work does not finish with one project, so the handover is written to keep it going. It documents the patterns we consolidated, the measures we agreed on for each flow and the items we noted but left out of scope. Some teams continue with us on a retainer for new features and further rework; others take the backlog in-house. Both are reasonable outcomes. The figures on this page describe a typical scope for a web product with an established user base. A larger product or a mobile app changes the number of flows and the length of each phase, and we size that during the audit."
    },
    closing: [
      {
        src: media("lAOgSTgCaHIdhC20Vvwr2gUJtQ.jpg"),
        alt: "Settings screen redesign with clear grouping and inline help text"
      },
      {
        src: media("zc5Nv5mvxNyf78zyPp8zfp84cM.jpg"),
        alt: "Release plan board with three phases and feature flags listed"
      }
    ]
  },
  {
    slug: "internal-tool-build",
    client: "Tech company, operations team",
    title: "Internal Tool Build",
    category: "Custom Solutions",
    image: media("ZK0k9kMGgE21P7r3puSMYZ8548.jpg"),
    stats: [
      {
        value: "6 wk",
        label: "Build time"
      },
      {
        value: "3",
        label: "Systems connected"
      },
      {
        value: "4",
        label: "User roles"
      },
      {
        value: "1 wk",
        label: "Demo cadence"
      }
    ],
    summary: "A custom internal tool that replaces a patchwork of spreadsheets and manual steps with one interface the team owns.",
    meta: [
      {
        label: "Industry",
        value: "Software & Operations"
      },
      {
        label: "Timeline",
        value: "6 Weeks"
      },
      {
        label: "Platform",
        value: "Internal Web App"
      },
      {
        label: "Engagement",
        value: "One-off project"
      }
    ],
    metrics: [
      {
        icon: "cadence",
        prefix: "",
        value: 6,
        suffix: " wk",
        label: "Build time",
        body: "One week of discovery, four of building in weekly increments, one for rollout, training and handover."
      },
      {
        icon: "scope",
        prefix: "",
        value: 3,
        suffix: "",
        label: "Systems connected",
        body: "A typical first version reads from and writes to the CRM, the billing system and the product database."
      },
      {
        icon: "team",
        prefix: "",
        value: 4,
        suffix: "",
        label: "User roles",
        body: "Views and permissions are designed per role, so each person sees the work that is theirs to do."
      },
      {
        icon: "output",
        prefix: "",
        value: 1,
        suffix: " wk",
        label: "Demo cadence",
        body: "A working build is shown to the people who will use it every week, and their feedback sets the next week’s work."
      }
    ],
    quote: {
      text: "Internal tools deserve the same care as the product customers see. The people using them do so all day, and every unclear screen costs time. We design for the person doing the task, then build it properly.",
      author: "Veoc Tech",
      role: "Design Engineering"
    },
    challenge: "Growing software companies run a surprising amount of their operations on spreadsheets, shared inboxes and admin panels nobody designed. The work gets done, but it depends on a few people remembering the right steps in the right order. This engagement starts by sitting with those people. We document the process as it actually happens, including the workarounds, and identify which steps need a person’s judgment and which are just copying information between systems. That distinction decides what the tool should do and what it should leave alone.",
    gallery: [
      {
        src: media("xarB3vJsV9EtuwQrQ8Pue19QBY.jpg"),
        alt: "Process map of a manual workflow across spreadsheets and inboxes"
      },
      {
        src: media("NzRvvlXwoys8d6lGvGI2jHo7A.jpg"),
        alt: "Internal dashboard with a task queue, filters and status labels"
      },
      {
        src: media("RqkSneiEeJCcORPGj3oP3UeArg.jpg"),
        alt: "Wide diagram of an internal tool connected to CRM, billing and product data"
      }
    ],
    approach: [
      "Discovery produces a short specification: the roles involved, the tasks each role performs, the systems that hold the data and the rules that govern each step. We design the main screens around the most frequent tasks first and keep the first version deliberately narrow. Building starts in the second week. We use the client’s existing stack and authentication where possible so the tool fits into their infrastructure and their engineers can maintain it. Integrations are built against real data early, because that is where assumptions tend to break. Every week ends with a demo to the people who will use the tool.",
      "Those demos shape the build more than the original specification does. Users point out the exception nobody mentioned, the field they always need next to another, the step that should be undoable. We adjust the plan each week and keep a visible list of what is in the first version and what is deferred. The final week covers permissions, audit logging, documentation and a rollout that runs the new tool alongside the old process until the team is confident. Handover includes the repository, deployment notes and a walkthrough with the engineers who will own it."
    ],
    feature: {
      src: media("kNGNmYyIzQyDRtxE51hOVskPKk.jpg"),
      alt: "Full-width admin interface showing a record detail view with activity history"
    },
    highlights: [
      "Discovery happens with the people doing the work. The tool is modeled on the real process, workarounds included.",
      "The first version is narrow on purpose. It covers the most frequent tasks well and defers the rest to a visible list.",
      "It is built on the client’s stack with their authentication, so their engineers can run and extend it after handover.",
      "A working build is demoed every week. Feedback from users sets the priorities for the following week."
    ],
    outcome: {
      statement: "The operations team ends up with one tool that holds the process, in place of a set of habits spread across documents and inboxes. New team members can follow it without a guide, and the engineers who inherit it have the code, the documentation and the context to keep improving it.",
      body: "The same approach applies to other custom work: a new feature inside an existing product, a rework of an admin area, or a small application that connects two systems. In each case we start from the task, keep the first version small and build in the open with weekly demos. Because the result lives in the client’s own infrastructure, there is no dependency on us to keep it running. Many teams come back with the deferred list a few months later, once they have used the tool enough to know what matters. The figures on this page describe a typical first version; more integrations or roles extend the build by weeks, not by a different process."
    },
    closing: [
      {
        src: media("SuoBj8GpgxW68LlBtlW6Br9rfY.jpg"),
        alt: "Role-based permissions table for an internal application"
      },
      {
        src: media("fEa8xNoZJMnBoMtsfjntaqlnfmE.jpg"),
        alt: "Team reviewing a working build of an internal tool on a shared screen"
      }
    ]
  },
  {
    slug: "product-launch-messaging-rollout",
    client: "SaaS scale-up, new product line",
    title: "Product Launch Messaging & Rollout",
    category: "Launch Strategy",
    image: media("LYQLqywSoqlHG7KLRJM70MIk.png"),
    stats: [
      {
        value: "8",
        label: "Competitors mapped"
      },
      {
        value: "4",
        label: "Angles tested"
      },
      {
        value: "3",
        label: "Rollout phases"
      },
      {
        value: "6",
        label: "Experiments / quarter"
      }
    ],
    summary: "Launch messaging and a phased rollout for a new product, built on a competitive SWOT analysis of the market.",
    meta: [
      {
        label: "Industry",
        value: "B2B Software"
      },
      {
        label: "Timeline",
        value: "10 Weeks"
      },
      {
        label: "Platform",
        value: "Website & Campaigns"
      },
      {
        label: "Engagement",
        value: "Retainer"
      }
    ],
    metrics: [
      {
        icon: "scope",
        prefix: "",
        value: 8,
        suffix: "",
        label: "Competitors mapped",
        body: "Direct and adjacent competitors are reviewed for positioning, pricing, messaging and the claims they repeat."
      },
      {
        icon: "output",
        prefix: "",
        value: 4,
        suffix: "",
        label: "Angles tested",
        body: "Four distinct ways of explaining the product are written up and tested on real pages and campaigns."
      },
      {
        icon: "team",
        prefix: "",
        value: 3,
        suffix: "",
        label: "Rollout phases",
        body: "Existing customers first, then the waitlist and warm audience, then the public launch across channels."
      },
      {
        icon: "cadence",
        prefix: "",
        value: 6,
        suffix: "",
        label: "Experiments per quarter",
        body: "After launch, a steady run of messaging and page tests turns customer feedback into regular website updates."
      }
    ],
    quote: {
      text: "A launch goes better when you already know what the market has heard too many times. We map what competitors say, find the angle they have left open, and test it before the launch depends on it.",
      author: "Veoc Tech",
      role: "GTM Engineering"
    },
    challenge: "A new product usually arrives with messaging written by the people who built it, in the terms they used while building it. Buyers compare it against alternatives the team has stopped noticing. This engagement begins with our competitive analysis framework: a detailed SWOT analysis of the market that covers how each competitor positions itself, what it promises, where customers say it falls short and which claims everyone in the category makes. The aim is to find a way of describing the product that is true, specific and not already taken.",
    gallery: [
      {
        src: media("HMEWU6mT85p4KSfghbp5B65fi8.png"),
        alt: "SWOT grid comparing competitors with highlighted open positions"
      },
      {
        src: media("rczpeoqJJMbkAUQYvv8Go9CMAfM.png"),
        alt: "Four landing page headline variants laid out for a messaging test"
      },
      {
        src: media("z7Iwfjz4S2K1bOVuow9h4RKqfnA.jpeg"),
        alt: "Wide rollout timeline with three launch phases and channel plan"
      }
    ],
    approach: [
      "The analysis feeds a short messaging document. We write several candidate angles, each with a headline, a supporting argument and the proof it relies on, and set them against the SWOT findings to see which ones a competitor could not easily copy. The strongest candidates are tested in the open: landing page variants, ad copy, outbound sequences and conversations with existing customers. We are looking for the angle that people repeat back in their own words, since that is the one that will travel. The chosen messaging then runs through everything the launch needs, from the product page and pricing to the announcement, onboarding copy and sales material.",
      "Rollout is planned in phases so the message can be corrected before it reaches the widest audience. Existing customers and a small group of prospects see the product first, and their questions show what the page failed to explain. We update the website and materials, then open to the waitlist and warm audience, then launch publicly. Design engineers build the launch pages and brand designers produce the assets, coordinated by a technical project manager with the client’s marketing team. After launch the work moves to a regular cadence: collect feedback, run experiments on the pages that matter and ship the changes that hold up."
    ],
    feature: {
      src: media("iV0CchRKQV2tbb4HX2q545utRdI.jpeg"),
      alt: "Full-width product launch page hero with headline, proof points and call to action"
    },
    highlights: [
      "Positioning starts from a SWOT analysis of the market, so the chosen angle is one competitors have left open.",
      "Messaging is tested on live pages and campaigns before the launch is built around it. Internal preference does not decide.",
      "Rollout runs in three phases. Questions from each audience are answered on the website before the next one sees it.",
      "After launch, customer feedback and experiments feed a regular schedule of website updates in place of a yearly rewrite."
    ],
    outcome: {
      statement: "The company launches with messaging it has already seen work on real audiences, a website that answers the questions early users asked, and a rollout plan each team can follow. The competitive analysis stays in use afterward as a reference for product, sales and marketing decisions.",
      body: "This engagement is designed to augment an existing marketing team, not replace it. We bring the framework, the design and engineering capacity and the project management; the client brings product knowledge and customer access. Most of these engagements continue as a retainer because the cycle is the valuable part: the market shifts, competitors change their story, customers explain what they bought and why, and the website should keep up. The figures on this page describe a typical launch for a new product line at an established software company. A smaller feature launch uses the same steps on a shorter timeline."
    },
    closing: [
      {
        src: media("7h8XeVsv8muzSPkOHXo8PEhsEY.jpeg"),
        alt: "Messaging document showing the chosen angle, proof points and sample copy"
      },
      {
        src: media("GshLDlKqamaXlrbqx5lfjomw7F8.jpeg"),
        alt: "Experiment log listing page tests and the feedback behind each one"
      }
    ]
  }
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Cards under “More Work”. The reference always lists the first three. */
export const moreProjects = () => projects.slice(0, 3);
