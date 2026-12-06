import { teamMembers } from "./about";
import { media } from "./site";

/** Inline run of rich text */
export type Inline = string | { strong: string } | { em: string };
export type ArticleBlock =
  | { type: "h2" | "h3"; text: string }
  | { type: "p"; content: Inline[] }
  | { type: "ul" | "ol"; items: Inline[][] };

export type Article = {
  slug: string;
  category: string;
  title: string;
  /** Shorter title for search results */
  seoTitle: string;
  excerpt: string;
  author: string;
  /** Title and portrait of the team member the piece is credited to (from `teamMembers` in data/about.ts) */
  authorRole?: string;
  authorPhoto?: string;
  image: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  /** Opening paragraph */
  intro: string;
  /** Large light statement under the intro */
  pullQuote: string;
  body: ArticleBlock[];
};

/** Credits an article to a team member by title: their role and portrait. */
const byline = (role: string) => ({
  authorRole: role,
  authorPhoto: teamMembers.find((m) => m.role === role)?.photo,
});

/** Copy for the articles index and the shared parts of the detail template. */
export const articlesPage = {
  title: "Insights",
  description:
    "Practical guides on conversion audits, design engineering, SEO and AEO, retention and competitive messaging for teams running live software products.",
  hero: media("i2PWRihXhhQOooVfgwdnSUsN598.jpg"),
  authorLabel: "Author -",
  publishedLabel: "Published -",
  moreTitle: "More Insights",
};

export const articles: Article[] = [
  {
    slug: "what-a-website-conversion-audit-actually-covers-and-what-it-should-hand-you",
    category: "Conversion",
    title: "What a Website Conversion Audit Actually Covers, and What It Should Hand You",
    seoTitle: "What a Website Conversion Audit Should Cover",
    excerpt: "A useful audit is not a list of opinions about your homepage. Here is what it should examine and what you should own when it ends.",
    author: "Veoc Tech Strategy",
    ...byline("Creative Director"),
    image: media("work/audit-agent-reports.jpg"),
    date: "2026-11-10",
    intro: "Most teams commission a website audit when a number stops moving: demo requests flatten, trial signups stall, paid traffic gets more expensive without converting any better. The audit that helps is the one that explains why, in order of impact, and leaves you with work you can schedule on Monday.",
    pullQuote: "An audit earns its fee when it changes what your team builds next. If nothing on the roadmap moves, you bought a document, not a diagnosis.",
    body: [
      { type: "h2", text: "An Audit Is a Diagnosis, Not a Redesign Brief" },
      {
        type: "p",
        content: [
          "A conversion audit answers one question: where does a qualified visitor lose the thread between arriving and taking the next step? That is a narrower job than reviewing the brand or critiquing the visual design, and it is more useful. At Veoc Tech we start every audit by writing down the one or two actions the site exists to produce, then trace each path that leads to them. Everything examined afterward is judged by whether it helps or hinders those paths."
        ]
      },
      { type: "h3", text: "The Three Layers Worth Examining" },
      { type: "p", content: ["A thorough audit looks at the site from three angles, because problems in one are often misread as problems in another:"] },
      {
        type: "ul",
        items: [
          [{ strong: "Message and Structure:" }, " Whether each page says who the product is for, what it does and why it is different, in the order a buyer needs to hear it."],
          [{ strong: "Interface and Flow:" }, " Navigation, forms, calls to action, pricing presentation and every step between first click and submitted form."],
          [{ strong: "Technical Foundation:" }, " Load performance, mobile rendering, accessibility, analytics accuracy and how search and answer engines read the pages."]
        ]
      },
      { type: "h2", text: "Evidence Before Opinion" },
      {
        type: "p",
        content: [
          "The weakest audits are heuristic reviews dressed up as research. A strong one pairs expert review with ",
          { strong: "behavioral evidence" },
          ": analytics funnels, session recordings, form analytics, search query data and, where possible, a handful of conversations with recent buyers and recent non-buyers. When evidence and expert judgment disagree, the audit should say so rather than pick a side quietly."
        ]
      },
      { type: "p", content: [{ strong: "How a Finding Should Be Built:" }] },
      {
        type: "ol",
        items: [
          [{ strong: "Observation:" }, " What is happening, on which page, for which segment of traffic."],
          [{ strong: "Cause:" }, " The most likely reason, with the evidence that supports it and the confidence level."],
          [{ strong: "Fix:" }, " A specific change, sized by effort, with the metric it is expected to move."]
        ]
      },
      { type: "h2", text: "What You Should Be Holding at the End" },
      {
        type: "p",
        content: [
          "The deliverable is a prioritized backlog, not a slide deck. Each item should be ranked by expected impact against effort, and written clearly enough that a designer or engineer who never attended the audit could pick it up. You should also receive a corrected measurement plan, because a surprising number of audits discover that the conversion events themselves are tracked wrongly, which makes every earlier decision suspect."
        ]
      },
      { type: "h3", text: "Signs the Audit Was Shallow" },
      {
        type: "p",
        content: [
          "Be wary of findings that could apply to any website: “simplify the navigation,” “add social proof,” “make the call to action more prominent.” Real findings name a page, a segment and a cause. Be equally wary of an audit with forty items at equal weight. Prioritization is the hard part of the work, and an unranked list hands that work back to you."
        ]
      },
      { type: "h2", text: "Conclusion: Buy the Backlog, Not the Report" },
      {
        type: "p",
        content: [
          "Before you commission an audit, ask what you will receive, who will be able to act on it and how the findings will be ranked. If the answers are a PDF, nobody in particular and alphabetically, keep looking. The right audit shortens your next quarter of website work because it tells you what to skip."
        ]
      },
      {
        type: "p",
        content: [
          "At Veoc Tech we treat the audit as the first sprint of the engagement rather than a separate product. The people who find the problems are the people who will design and ship the fixes, which keeps findings honest about effort and keeps the backlog from gathering dust. Whoever you work with, hold them to the same standard: every finding should be something you can build, measure and learn from."
        ]
      }
    ]
  },
  {
    slug: "aeo-vs-seo-getting-cited-by-answer-engines-without-abandoning-search",
    category: "Search",
    title: "AEO vs SEO: Getting Cited by Answer Engines Without Abandoning Search",
    seoTitle: "AEO vs SEO: Getting Cited by Answer Engines",
    excerpt: "Answer engines change how buyers research software. The work that earns citations overlaps with good SEO more than most teams expect.",
    author: "Veoc Tech Search",
    ...byline("AI Engineer"),
    image: media("work/ask-bright-chat.jpg"),
    date: "2026-10-27",
    intro: "Buyers now ask answer engines such as ChatGPT or Perplexity to shortlist tools, compare vendors and explain categories before they ever open a results page. That does not make search optimization obsolete. It means your content has a second audience: systems that read, summarize and decide whether to cite you.",
    pullQuote: "Search rewards the page that best matches a query. Answer engines reward the source that is easiest to quote accurately. Good content can do both.",
    body: [
      { type: "h2", text: "Two Systems, One Body of Content" },
      {
        type: "p",
        content: [
          "Search engine optimization earns a ranked position and a click. Answer engine optimization earns a mention or a citation inside a generated response, often without a click at all. The mechanics differ, but both depend on the same raw material: pages that are crawlable, clearly structured and specific about what they claim. At Veoc Tech we plan the two together, because splitting them into separate programs produces duplicate content and contradictory priorities."
        ]
      },
      { type: "h3", text: "1. What Carries Over From SEO" },
      { type: "p", content: ["Most of the fundamentals transfer directly, and skipping them undermines both channels."] },
      {
        type: "ul",
        items: [
          [{ strong: "Technical Access:" }, " Pages that render without client-side tricks, load quickly and are not blocked from the crawlers you want reading them."],
          [{ strong: "Topical Depth:" }, " Coverage of a subject across connected pages, rather than a single thin page per keyword."],
          [{ strong: "Credible Sourcing:" }, " Named authors, dated updates and claims that other reputable sites reference or corroborate."]
        ]
      },
      { type: "h2", text: "What Answer Engines Need That Search Does Not" },
      {
        type: "p",
        content: [
          "An answer engine has to lift a passage out of your page and restate it without getting it wrong. That favors ",
          { strong: "extractable writing" },
          ": a direct answer near the top of a section, definitions that stand on their own, and comparisons laid out so the relationships are unambiguous. Clever headlines and answers buried under a long preamble work against you."
        ]
      },
      { type: "p", content: [{ strong: "Practical Changes to Make First:" }] },
      {
        type: "ol",
        items: [
          [{ strong: "Answer First:" }, " Open each section with the plain answer, then add the nuance."],
          [{ strong: "State the Facts:" }, " Put pricing model, integrations, limits and ideal customer in text, not only in images."],
          [{ strong: "Be Consistent:" }, " Describe your product the same way on your site, docs, listings and profiles."]
        ]
      },
      { type: "h2", text: "Where the Two Pull Apart" },
      {
        type: "p",
        content: [
          "There is real tension in measurement. Search gives you impressions, positions and clicks. Answer engines give you far less, so progress is tracked by ",
          { strong: "prompt sampling" },
          ": a fixed set of buyer questions run on a schedule, recording whether you are mentioned, how you are described and which sources are cited. It is manual and imperfect, and it is still the most honest signal available."
        ]
      },
      { type: "h3", text: "The Role of Third-Party Sources" },
      {
        type: "p",
        content: [
          "Answer engines lean heavily on pages you do not control: review sites, community threads, comparison articles and documentation. If those describe your product in ",
          { strong: "outdated or inaccurate terms" },
          ", the generated answer will too. Part of the work is finding the sources that keep getting cited for your category and correcting or contributing to them where that is legitimately possible."
        ]
      },
      { type: "h2", text: "Looking Ahead: One Editorial Standard" },
      {
        type: "p",
        content: [
          "The durable approach is to stop treating this as a choice. Write for a reader who wants a ",
          { strong: "clear, verifiable answer" },
          ", structure the page so a machine can find that answer, and keep the technical foundation sound. That standard serves a person scanning a results page and a model assembling a response equally well."
        ]
      },
      {
        type: "p",
        content: [
          "Search traffic is still where most demand for software is captured, and abandoning it to chase citations would be a mistake. The reverse mistake is assuming rankings alone will keep you in the conversation as research habits shift. Audit your key pages for extractability, set up a prompt sample you review monthly, and fix how your product is described wherever buyers and models go to learn about it."
        ]
      }
    ]
  },
  {
    slug: "design-engineering-why-the-people-who-design-the-page-should-ship-it",
    category: "Engineering",
    title: "Design Engineering: Why the People Who Design the Page Should Ship It",
    seoTitle: "Design Engineering: Why Designers Should Ship",
    excerpt: "The handoff between design and development is where conversion work loses its detail. Design engineering removes the handoff.",
    author: "Veoc Tech Design Engineering",
    ...byline("Senior Product Engineer"),
    image: media("work/verdant-services.jpg"),
    date: "2026-10-13",
    intro: "A marketing site is usually designed by one group and built by another, with a file and a meeting in between. Every decision that does not survive that crossing costs something: a hover state, a loading sequence, the spacing that made a pricing table readable. Design engineering is the practice of closing that gap.",
    pullQuote: "The details that persuade a visitor are the first ones lost in a handoff. Keep the decision and the implementation in the same hands and they survive.",
    body: [
      { type: "h2", text: "Beyond the Handoff: One Discipline, Not Two" },
      {
        type: "p",
        content: [
          "A design engineer designs in the medium the work ships in. They can reason about hierarchy, copy and layout, and they can write the production components that express them. At Veoc Tech we staff website work this way because conversion problems rarely respect the boundary between a mockup and a codebase. A form that feels slow is a design problem and an engineering problem at once, and it is solved fastest by someone who can see both."
        ]
      },
      { type: "h3", text: "Three Things the Handoff Loses" },
      { type: "p", content: ["When design and build are separated, the same categories of detail go missing on almost every project:"] },
      {
        type: "ul",
        items: [
          [{ strong: "States and Edges:" }, " Empty, loading, error and long-content states that a static mockup never shows, so the developer invents them under deadline."],
          [{ strong: "Motion and Timing:" }, " Transitions that direct attention to the next step, which are hard to specify in a file and easy to cut when time runs short."],
          [{ strong: "Responsive Intent:" }, " How a layout should reflow between the three breakpoints that were drawn, which is where most visitors on real devices actually land."]
        ]
      },
      { type: "h2", text: "Designing in the Browser" },
      {
        type: "p",
        content: [
          "Design engineering does not mean skipping design tools. It means moving to ",
          { strong: "real components" },
          " early. Explore direction in a canvas, then build the page with real content, real data and real viewport sizes. Problems that are invisible in a mockup, such as a headline that wraps badly or a testimonial that runs long, show up immediately and get fixed while the decision is still ",
          { em: "cheap" },
          " to change."
        ]
      },
      { type: "p", content: [{ strong: "What Changes in the Workflow:" }] },
      {
        type: "ol",
        items: [
          [{ strong: "Shorter Loops:" }, " A change is proposed, built and reviewed on a preview link the same day."],
          [{ strong: "Reviews on the Real Thing:" }, " Stakeholders react to a working page on their own phone, not a screenshot of an idealized one."],
          [{ strong: "A Shared System:" }, " Tokens and components are defined once in code and reused, so the tenth page is as consistent as the first."]
        ]
      },
      { type: "h2", text: "Why It Matters for Conversion" },
      {
        type: "p",
        content: [
          "Conversion work is iterative by nature. You form a hypothesis, change a page, measure and repeat. If each iteration needs a design pass, a ticket, a sprint slot and a QA cycle, you will run a handful of experiments a year. When the person with the hypothesis can ship the change, performance budget and tracking included, the pace of learning changes and so does the quality of what you learn."
        ]
      },
      { type: "h3", text: "Where Specialists Still Matter" },
      {
        type: "p",
        content: [
          "None of this argues against specialists. Brand designers set the visual language a design engineer works within, and back-end or platform engineers own systems a marketing site only touches. The claim is narrower: for the surface a visitor actually sees and uses, splitting authorship in two creates more loss than it prevents. Pair a strong brand foundation with people who can carry it all the way to production."
        ]
      },
      { type: "h2", text: "Conclusion: Judge the Shipped Page" },
      {
        type: "p",
        content: [
          "The only version of a design that affects your pipeline is the one in production. A process that produces beautiful files and compromised pages is optimizing for the wrong artifact. Ask whoever builds your site how many people a decision passes through before it goes live, and what tends to get lost on the way."
        ]
      },
      {
        type: "p",
        content: [
          "If you are hiring or choosing a partner, look for people who show you live work and can explain both why it looks the way it does and how it was built. Ask them to change something small in front of you. Teams that design and ship as one motion will do it without scheduling a follow-up, and that responsiveness is exactly what a site needs when it is expected to keep improving after launch."
        ]
      }
    ]
  },
  {
    slug: "retention-is-a-ui-problem-reworking-live-product-interfaces-without-breaking-habits",
    category: "Retention",
    title: "Retention Is a UI Problem: Reworking Live Product Interfaces Without Breaking Habits",
    seoTitle: "Retention Is a UI Problem: Reworking Live UX",
    excerpt: "Churn is often blamed on pricing or missing features. Much of it starts in an interface that makes the valuable thing hard to repeat.",
    author: "Veoc Tech Product",
    ...byline("Senior Digital Designer"),
    image: media("work/countersign-inspector.jpg"),
    date: "2026-09-29",
    intro: "Users stay with a product when returning to it is easy and rewarding, and they drift when it is not. That makes retention a design concern as much as a commercial one. The difficulty is that a live product has habits built into it, and a rework that ignores them can cost more users than it keeps.",
    pullQuote: "Every existing user has learned your interface, flaws included. A rework has to respect that learning while removing the reasons people stop coming back.",
    body: [
      { type: "h2", text: "Where Retention Actually Breaks" },
      {
        type: "p",
        content: [
          "When a customer cancels, the stated reason is usually price or a missing feature. The underlying cause is frequently that they stopped using the product weeks earlier, because the action that delivers value took too many steps, was hard to find again or failed in a way the interface never explained. Finding those moments means looking at ",
          { strong: "behavior, not exit surveys" },
          ": which actions retained users repeat, and where everyone else falls off."
        ]
      },
      { type: "h3", text: "The Interface Signals to Look For" },
      { type: "p", content: ["A user experience audit of a live product should check four things before any redesign is proposed:"] },
      {
        type: "ul",
        items: [
          [{ strong: "Time to Value:" }, " How many screens and decisions sit between sign-in and the first useful outcome."],
          [{ strong: "Return Paths:" }, " Whether a returning user lands somewhere that shows what changed and what to do next."],
          [{ strong: "Dead Ends:" }, " Empty states, errors and permission walls that stop a session with no suggested way forward."],
          [{ strong: "Buried Features:" }, " Capabilities customers ask for in support tickets that already exist but cannot be found."]
        ]
      },
      { type: "h2", text: "Changing an Interface People Already Know" },
      {
        type: "p",
        content: [
          "Existing users navigate by memory. Move a control and you have broken a habit, even if the new position is objectively better. At Veoc Tech we map the high-frequency paths first and treat them as protected: they can be made faster, but their location and shape should change only with strong evidence and a clear transition for the people who rely on them."
        ]
      },
      { type: "p", content: [{ strong: "A Safe Sequence for Rework:" }] },
      {
        type: "ol",
        items: [
          [{ strong: "Fix Before You Move:" }, " Remove friction inside existing screens before relocating anything."],
          [{ strong: "Release in Slices:" }, " Ship one flow at a time behind a flag, to a subset of accounts first."],
          [{ strong: "Watch the Core Action:" }, " Compare repeat usage of the key action, not just clicks on the new design."]
        ]
      },
      { type: "h2", text: "Rework Versus Redesign" },
      {
        type: "p",
        content: [
          "A full redesign is appealing because it promises to fix everything at once. For a live product it also changes everything at once, which makes it impossible to tell what helped and guarantees a period where every user is a beginner again. Incremental rework is less dramatic and far easier to steer. You learn from each slice, and you can stop or reverse a change that hurts."
        ]
      },
      { type: "h3", text: "Internal Tools Count Too" },
      {
        type: "p",
        content: [
          "Retention is also shaped by interfaces customers never see. If your support or success team works in an admin panel that hides account context, responses slow down and problems go unnoticed until renewal. A small investment in internal tooling, such as a clear account health view or a faster way to act on a ticket, often does more for retention than another customer-facing feature."
        ]
      },
      { type: "h2", text: "Conclusion: Protect the Habit, Remove the Friction" },
      {
        type: "p",
        content: [
          "Good retention work is ",
          { em: "conservative" },
          " about what users already rely on and aggressive about what gets in their way. Start from the behavior of the customers who stay, identify the points where others give up, and change those points in small, measurable releases."
        ]
      },
      {
        type: "p",
        content: [
          "The result is rarely a dramatic before-and-after screenshot. It is a product that feels steadily easier to come back to, with fewer support tickets about things that should have been obvious. For a team with a live product and paying customers, that kind of steady improvement is worth more than a relaunch, and it carries much less risk of losing the users you already earned."
        ]
      }
    ]
  },
  {
    slug: "a-swot-based-competitive-framework-for-finding-and-testing-new-messaging-angles",
    category: "Strategy",
    title: "A SWOT-Based Competitive Framework for Finding and Testing New Messaging Angles",
    seoTitle: "A SWOT Framework for Testing New Messaging",
    excerpt: "SWOT has a reputation as a workshop exercise. Used rigorously, it is a fast way to find positioning your competitors have left open.",
    author: "Veoc Tech Strategy",
    ...byline("Creative Director"),
    image: media("work/lentisca-pantry.jpg"),
    date: "2026-09-08",
    intro: "In a crowded software category, most homepages make the same three promises in slightly different words. Standing out is less about inventing a new claim than about finding a true one nobody else is making. A disciplined SWOT analysis of the market, followed by real testing, is a reliable way to find it.",
    pullQuote: "A messaging angle is a hypothesis about what buyers care about and competitors have ignored. Treat it like one: write it down, test it, keep what works.",
    body: [
      { type: "h2", text: "Why SWOT, and Why It Usually Fails" },
      {
        type: "p",
        content: [
          "SWOT fails when it is done from memory in a single meeting and filed away. It works when each quadrant is filled with ",
          { strong: "evidence gathered from the market" },
          ": competitor sites and pricing pages, product changelogs, review platforms, sales call notes, support tickets and lost-deal reasons. At Veoc Tech we run it as a research exercise first and a discussion second, so the conversation is about what the evidence shows rather than what the loudest person believes."
        ]
      },
      { type: "h3", text: "What to Collect for Each Competitor" },
      {
        type: "ul",
        items: [
          [{ strong: "Stated Positioning:" }, " The headline claim, the audience they name and the proof they offer on their main landing pages."],
          [{ strong: "Buyer Reactions:" }, " Recurring praise and complaints in public reviews and community discussions, in the buyers’ own words."],
          [{ strong: "Commercial Shape:" }, " Pricing model, packaging, onboarding path and which segments they visibly prioritize or neglect."]
        ]
      },
      { type: "h2", text: "From Quadrants to Angles" },
      {
        type: "p",
        content: [
          "The value is in the intersections. A strength of yours that lines up with a widely reported weakness of a competitor is a candidate angle. So is a market opportunity nobody addresses on their site, or a threat you can speak to more credibly than anyone else. Each ",
          { strong: "candidate angle" },
          " should be written as a single sentence a buyer would recognize, with the evidence behind it noted alongside."
        ]
      },
      { type: "p", content: [{ strong: "How to Screen a Candidate Angle:" }] },
      {
        type: "ol",
        items: [
          [{ strong: "True:" }, " The product genuinely delivers it today, without caveats."],
          [{ strong: "Relevant:" }, " Buyers raise the underlying problem themselves, unprompted."],
          [{ strong: "Open:" }, " No direct competitor already leads with the same claim."]
        ]
      },
      { type: "h2", text: "Testing: Cheap Signals Before Expensive Changes" },
      {
        type: "p",
        content: [
          "An angle that survives screening is still a guess. Test it where feedback is fast before you rewrite the homepage. Paid search and social ads let you compare headlines against the same audience. Outbound email subject lines and opening sentences do the same for a named segment. A dedicated landing page per angle, with the same offer and form, shows whether interest holds past the first click."
        ]
      },
      { type: "h3", text: "Reading the Results Honestly" },
      {
        type: "p",
        content: [
          "Decide in advance what result would make you adopt an angle and what would make you drop it. Small tests produce noisy data, so look for consistent direction across channels rather than a single winning number, and check the quality of the leads as well as the volume. An angle that attracts many signups from the wrong kind of company is not a winner, however good the click-through rate looks."
        ]
      },
      { type: "h2", text: "Conclusion: Make It a Standing Practice" },
      {
        type: "p",
        content: [
          "Markets move. Competitors ship features, reposition and change pricing, and an angle that was open last year may be crowded now. The framework pays off when it is repeated on a schedule: refresh the evidence each quarter, retire angles that have stopped working and promote the ones that tested well into the site, the sales deck and the product itself."
        ]
      },
      {
        type: "p",
        content: [
          "None of this requires a large research budget. It requires a consistent method, a place where the evidence lives and the discipline to let test results overrule internal preference. Teams that work this way stop arguing about messaging in the abstract, because they have a shared record of what was tried, what buyers responded to and why the current positioning is what it is."
        ]
      }
    ]
  },
  {
    slug: "from-customer-feedback-to-website-update-a-release-cadence-for-your-marketing-site",
    category: "Process",
    title: "From Customer Feedback to Website Update: A Release Cadence for Your Marketing Site",
    seoTitle: "A Release Cadence for Your Marketing Site",
    excerpt: "Your product ships every week while your website changes twice a year. A simple cadence closes that gap, especially around launches.",
    author: "Veoc Tech GTM Engineering",
    ...byline("Junior GTM Engineer"),
    image: media("work/sable-release.jpg"),
    date: "2026-08-18",
    intro: "Most software teams release product updates continuously and treat the marketing site as a project that gets redone every couple of years. In between, the site drifts away from what the product does and what customers say about it. Running the website on a release cadence of its own fixes that.",
    pullQuote: "Your customers describe your product better than your homepage does. A release cadence is how their words get onto the page while they still apply.",
    body: [
      { type: "h2", text: "The Site as a Product, Not a Project" },
      {
        type: "p",
        content: [
          "A website run as a project has a launch date and then an owner who is busy with something else. A website run as a product has a backlog, a rhythm and someone accountable for what ships. At Veoc Tech we set this up as a recurring cycle, usually two weeks, in which feedback is collected, a small set of changes is chosen, built and released, and the results are reviewed before the next cycle starts."
        ]
      },
      { type: "h3", text: "Where the Feedback Comes From" },
      {
        type: "ul",
        items: [
          [{ strong: "Sales Conversations:" }, " The questions prospects ask on every call are the questions your pages are failing to answer."],
          [{ strong: "Support and Success:" }, " Confusion about what a plan includes or how a feature works usually starts with unclear website copy."],
          [{ strong: "Customer Language:" }, " Phrases from reviews, interviews and onboarding calls that explain the value more plainly than internal wording."]
        ]
      },
      { type: "h2", text: "Turning Feedback Into a Backlog" },
      {
        type: "p",
        content: [
          "Raw feedback is not a task list. Each cycle begins with a short triage in which recurring themes are grouped and turned into ",
          { strong: "specific page changes" },
          ": a new FAQ entry, a rewritten section, a comparison table, a clearer pricing note. Anything raised once is logged and left alone until it comes up again."
        ]
      },
      { type: "p", content: [{ strong: "What a Single Cycle Looks Like:" }] },
      {
        type: "ol",
        items: [
          [{ strong: "Collect:" }, " Pull themes from sales, support and analytics into one shared list."],
          [{ strong: "Select:" }, " Choose a few changes, each tied to a page and a metric."],
          [{ strong: "Ship and Review:" }, " Release, annotate the date in analytics and check the effect next cycle."]
        ]
      },
      { type: "h2", text: "Launching New Products on the Same Rhythm" },
      {
        type: "p",
        content: [
          "A cadence makes launches calmer. Instead of a scramble in the final week, the launch is planned as a sequence of releases: positioning and naming agreed first, then the product page, then supporting pages, navigation, pricing and help content. Each step ships when it is ready, and the announcement points at a site that already explains the new product properly."
        ]
      },
      { type: "h3", text: "Communicating One Thing Clearly" },
      {
        type: "p",
        content: [
          "The most common launch mistake is trying to say everything. Pick the single outcome the new product delivers, the customer it is for and the proof you can show today. Write the launch page around those three points and let the details live further down or in documentation. After release, the same feedback loop tells you which questions the page left open, and the next cycle answers them."
        ]
      },
      { type: "h2", text: "Conclusion: Small Releases, Compounding Clarity" },
      {
        type: "p",
        content: [
          "A steady rhythm of small website releases beats an occasional large one for the same reason it does in product development. Each change is easy to review, easy to measure and easy to undo. Over a few quarters the site becomes an accurate, current account of what you sell and why it matters, written largely in the language of the people who buy it."
        ]
      },
      {
        type: "p",
        content: [
          "Start modestly. Name an owner, open a shared list for feedback and commit to one release every two weeks, even if the first few are a single paragraph each. The habit matters more than the size of any one change, and once it is in place your next product launch has somewhere dependable to land."
        ]
      }
    ]
  }
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

/** The next three articles after `slug`, wrapping around, for “More Insights”. */
export const moreArticles = (slug: string) => {
  const i = articles.findIndex((a) => a.slug === slug);
  return [1, 2, 3].map((n) => articles[(i + n) % articles.length]);
};

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
