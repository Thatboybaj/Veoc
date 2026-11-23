import { media } from "../site";
import { legacyBlank } from "./stub";
import type { ProductCase, Project, Retrospective } from "./types";

const p = (file: string) => media(`cases/tatizo/${file}.webp`);

const img = {
  home: { src: p("home-admin"), alt: "Tatizo admin home with team metrics, quick actions, notifications and module categories" },
  designer: { src: p("workflow-designer"), alt: "Workflow designer with a component library, a trigger-to-action sequence and workflow settings" },
  approvals: { src: p("workflow-approval"), alt: "Approvals screen with pending items, past outcomes, overdue reminders and notes" },
  documents: { src: p("doc-versions"), alt: "Document version control table with category, draft, published and archived status, and history actions" },
  roles: { src: p("roles-access"), alt: "Roles and access editor with a permission matrix for view, create, edit, delete, approve and export" },
  budget: { src: p("budget-tracker"), alt: "Budget tracker with budget totals, a monthly breakdown chart and spend against budget" },
  gantt: { src: p("project-gantt"), alt: "Project Gantt chart with tasks grouped by status, priority flags, progress and subtasks" },
  analytics: { src: p("analytics-dashboard"), alt: "Business analytics dashboard with sales, revenue, customer retention and a regional heatmap" },
  forecast: { src: p("analytics-forecast"), alt: "Predictive analytics screen with a revenue forecast, scenario controls and a scenario comparison" },
  faults: { src: p("facility-faults"), alt: "Facility maintenance screen with severity-ranked fault alerts, work orders and a repair log" },
  assets: { src: p("asset-lifecycle"), alt: "Asset lifecycle table with maintenance and disposal status, stock statistics and quick actions" },
  messaging: { src: p("messaging-schedule"), alt: "Team messaging with channels, a project thread, shared files and project details, with names masked" },
  searchEmpty: { src: p("state-search-empty"), alt: "Message search with no results, the active filters and a tip for refining the search" },
  broadcastEmpty: { src: p("state-broadcast-empty"), alt: "Empty broadcast screen explaining the feature with a single create action" },
  mobileGantt: { src: p("mobile-gantt"), alt: "Project task list on mobile, grouped by status with priority and progress" },
  mobileAnalytics: { src: p("mobile-analytics"), alt: "Business analytics on mobile with stacked filters and a sales trend chart" },
};

const tatizoCase: ProductCase = {
  accent: "#075E54",
  tint: "#E6EFEE",
  deep: "#023127",
  on: "paper",
  tagline: "One workspace for the people, money, projects, buildings and stock behind a business",
  hero: img.home,
  about: {
    label: "About Project",
    body: "Tatizo is a web and mobile business operations platform that brings ERP, business intelligence, workflow automation and collaboration together. Staff, managers and administrators each get a home suited to their role, and a master admin layer manages sub-accounts, client subscriptions and resellers.",
  },
  facts: [
    { value: "12", label: "Workspace modules" },
    { value: "6", label: "Permission actions" },
    { value: "440+", label: "Desktop frames" },
    { value: "470+", label: "Mobile frames" },
  ],
  modules: {
    label: "Modules",
    title: "Every department, under one navigation",
    body: "The sidebar mirrors how a company is organized, so each team has a clear home while records, approvals and people stay connected across the business.",
    items: [
      { name: "Home", body: "Role-based overview of metrics, tasks, alerts and shortcuts." },
      { name: "Documents", body: "Version control, secure sharing and privileged access." },
      { name: "Human Resources", body: "Employees, leave, performance, recruitment and onboarding." },
      { name: "Workflow Automation", body: "Build task automations and route approvals." },
      { name: "Financial Management", body: "Budgets, invoices, bill payments, expenses and reports." },
      { name: "Projects", body: "List, board and Gantt views with resources and milestones." },
      { name: "Business Analytics", body: "KPI dashboards, forecasts and custom reports." },
      { name: "Facility", body: "System health, maintenance, SCADA and asset locations." },
      { name: "Communications", body: "Channels, direct messages, scheduling and broadcasts." },
      { name: "Staff", body: "Shifts, timesheets, overtime, attendance and compliance." },
      { name: "Inventory", body: "Stock tracking, requisitions, vendors and asset lifecycles." },
      { name: "Reports", body: "Templates, form creation, approvals and exports." },
    ],
  },
  process: {
    label: "Process",
    title: "How a senior team would shape it",
    body: "A platform this broad succeeds or fails on its structure, so each stage settles a shared decision before any department’s screens multiply.",
    stages: [
      { name: "Discovery", items: ["Department job mapping", "Role and tenant model", "Sensitive data audit"] },
      { name: "Structure", items: ["Module architecture", "Permission framework", "Shared record patterns"] },
      { name: "Product Design", items: ["Cross-team workflows", "Approval patterns", "Data-dense views"] },
      { name: "Hardening", items: ["Empty and alert states", "Mobile layouts", "Design system"] },
    ],
  },
  flows: [
    {
      label: "Workflow Automation",
      title: "Turn routine decisions into visible routes",
      body: "Work that usually moves through chat and memory becomes a defined sequence. The designer assembles triggers, tasks, conditions and actions, while the approvals view keeps pending decisions, past outcomes and overdue reminders together.",
      steps: ["Choose a trigger", "Add conditions", "Route for approval", "Review the outcome"],
      desktop: [img.designer, img.approvals],
    },
    {
      label: "Documents and Access",
      title: "Control who can see and change what",
      body: "One platform holding HR, finance and legal records needs precise boundaries. Documents carry a visible lifecycle and history, and roles are configured through a matrix that sets each action on each resource.",
      steps: ["Store the document", "Track its version", "Define the role", "Apply the permissions"],
      desktop: [img.documents, img.roles],
    },
    {
      label: "Money and Delivery",
      title: "Connect the budget to the work it funds",
      body: "Finance and project teams often plan in separate tools. Tatizo places budget tracking and project delivery in one system, with status, priority and progress readable at a glance in the Gantt view.",
      steps: ["Set the budget", "Plan the project", "Assign the work", "Track progress"],
      desktop: [img.budget, img.gantt],
      mobile: [img.mobileGantt],
    },
    {
      label: "Business Intelligence",
      title: "Move from reporting to planning",
      body: "Dashboards explain what has happened, and the forecasting view helps leaders test what could happen next. Scenario controls let a user adjust assumptions and compare outcomes side by side.",
      steps: ["Read the trends", "Open the forecast", "Adjust assumptions", "Compare scenarios"],
      desktop: [img.analytics, img.forecast],
      mobile: [img.mobileAnalytics],
    },
    {
      label: "Physical Operations",
      title: "Bring buildings and assets into the same system",
      body: "Most business software stops at the office door. Tatizo tracks faults, work orders, repairs and the lifecycle of physical assets, so operational issues sit beside the people and budgets needed to resolve them.",
      steps: ["Catch the fault", "Raise a work order", "Log the repair", "Update the asset"],
      desktop: [img.faults, img.assets],
    },
    {
      label: "Communications",
      title: "Keep the conversation next to the work",
      body: "Project channels combine the thread, members, files, priority and dates in a single view, which reduces the need to leave the platform to understand the context of a decision.",
      steps: ["Open the channel", "Discuss the work", "Share the file", "Check the details"],
      desktop: [img.messaging],
    },
  ],
  states: {
    label: "System States",
    title: "Clear signals when work stops or goes wrong",
    body: "An operations platform is used on difficult days as well as quiet ones. The file plans for first use, empty results and live faults, with a next step in each case.",
    items: [
      { name: "Severity-ranked faults", image: { src: img.faults.src, alt: "Fault alert cards ranked high, medium and low above the work order table" } },
      { name: "No search results", image: img.searchEmpty },
      { name: "First broadcast", image: img.broadcastEmpty },
    ],
  },
  system: {
    label: "Design System",
    title: "A steady system for twelve departments",
    colors: [
      { name: "Primary", hex: "#075E54", note: "Brand, navigation and actions" },
      { name: "Deep Green", hex: "#023127", note: "Website and brand surfaces" },
      { name: "Primary Shade", hex: "#E6EFEE", note: "Selected and soft surfaces" },
      { name: "Error", hex: "#B3261E", note: "Alerts and critical status" },
    ],
    typeFamily: "Inter",
    typeNote: "A single highly legible family in regular, medium and semibold keeps tables, forms, charts and messages consistent across every module.",
  },
  responsive: {
    label: "Responsive",
    title: "Operations do not stay at a desk",
    body: "Mobile frames exist across the product. Layouts stack charts, wrap filters and keep task status readable for managers and staff working away from a computer.",
    pairs: [
      { desktop: img.gantt, mobile: img.mobileGantt },
      { desktop: img.analytics, mobile: img.mobileAnalytics },
    ],
  },
  closing: {
    title: "Running your business across too many tools?",
    body: "We design complex operational products that give every team one clear place to work, with the right controls around sensitive information.",
  },
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the Figma file. It does not report research findings or measured results. Names, messages and metrics in the screens are sample interface data, and personal details have been masked.",
  basis: [
    "The Tatizo Figma file and its module structure",
    "Desktop and mobile frames across the product’s departments",
    "The role, sub-account, empty and alert states in the file",
    "The file’s color and type variables",
  ],
  problem: {
    title: "Replacing a patchwork without creating a maze",
    body: "Growing organizations often run HR, finance, projects, facilities, inventory and messaging in separate tools, leaving approvals and records scattered between them. A single platform can close those gaps, but it creates a harder design problem: twelve departments must share one interface without overwhelming anyone, and sensitive pay, personnel and legal information must stay limited to the right people. Tatizo also serves multiple organizations through sub-accounts, so every decision about navigation, permissions and data has to hold at the level of a team, a company and a reseller.",
  },
  whyItMattered: {
    body: "When one product becomes the operating layer of a company, its design errors stop being cosmetic. They affect pay, compliance, safety and trust.",
    stakes: [
      "A loose permission can expose personnel or financial records",
      "An unclear approval can stall work across several departments",
      "A missed facility alert can become a physical safety issue",
      "Working in the wrong sub-account carries legal and commercial risk",
    ],
  },
  approach: {
    title: "Design the operating model before the screens",
    body: "A senior team would treat roles, records and approvals as shared infrastructure, then let each department build on the same foundations.",
    steps: [
      { name: "Map the organization", body: "Define departments, roles and handoffs before drawing navigation." },
      { name: "Build access first", body: "Make the permission model a core structure across every module." },
      { name: "Standardize the patterns", body: "Reuse tables, filters, status tags and approvals so one module teaches the next." },
      { name: "Tailor by role", body: "Give base users, admins and super admins a different starting view." },
      { name: "Plan for exceptions", body: "Design alerts, empty states and overdue paths alongside the ideal flow." },
    ],
  },
  principles: [
    { name: "Consistency and standards", source: "Nielsen’s heuristics", application: "A shared shell, table style and status language carry across all twelve modules." },
    { name: "Visibility of system status", source: "Nielsen’s heuristics", application: "Approval, document, fault and asset states are labeled directly in their tables." },
    { name: "Least privilege", application: "Roles grant specific actions per resource, and locked rows show which permissions cannot change." },
    { name: "Progressive disclosure", application: "Collapsible navigation and permission groups keep a very large product manageable." },
  ],
  decisions: [
    {
      decision: "Make permissions a visible matrix",
      rationale: "Administrators can audit a grid of actions and resources faster than a long list of separate toggles.",
      evidence: "Roles & Access sets view, create, edit, delete, approve and export per resource, with grant-all, read-only and clear-all shortcuts.",
      image: img.roles,
    },
    {
      decision: "Give every module the same shell",
      rationale: "In a product this wide, a fixed frame protects orientation as people move between departments.",
      evidence: "The expandable sidebar, global search, organization switcher and notifications persist across the module screens.",
      image: img.home,
    },
    {
      decision: "Separate pending approvals from outcomes",
      rationale: "Approvers need to see what requires action now without losing the record of what was decided.",
      evidence: "The Approvals screen divides Pending Approval and Approval Request outcomes, beside overdue and reminder notifications.",
      image: img.approvals,
    },
    {
      decision: "Rank facility faults by severity",
      rationale: "During an incident, the interface should direct attention before a person has to read a table.",
      evidence: "Alert cards show fault type, time and severity above the work order and repair log tables.",
      image: img.faults,
    },
    {
      decision: "Frame forecasts as scenarios",
      rationale: "Predictions are more useful and more honest when leaders can test assumptions and see a range.",
      evidence: "Predictive Analytics pairs a confidence legend with scenario controls and a baseline comparison.",
      image: img.forecast,
    },
  ],
  tradeoffs: [
    {
      chose: "One unified platform",
      over: "Best-of-breed tools joined by integrations",
      because: "It keeps records and approvals connected, at the cost of a larger product to learn, migrate to and maintain.",
    },
    {
      chose: "Granular role permissions",
      over: "A few fixed access levels",
      because: "Sensitive departments need precision, although setup is heavier, which is why the file includes reusable access presets.",
    },
    {
      chose: "Dense, table-led screens",
      over: "Simplified card layouts",
      because: "Operators compare many records at once, while infrequent users rely on role-based homes and quick actions.",
    },
  ],
  measureNext: [
    { metric: "Time to first completed workflow", why: "Tests whether a new organization reaches value quickly.", method: "Measure from account creation to the first approved automated workflow." },
    { metric: "Approval cycle time", why: "Shows whether routing removes delays between teams.", method: "Compare request and decision timestamps by department." },
    { metric: "Permission corrections", why: "Reveals whether the access model is understood.", method: "Log role edits and access reversals soon after a role is assigned." },
    { metric: "Fault acknowledgment time", why: "Indicates whether alerts attract attention when it matters.", method: "Track time from alert to work order by severity." },
    { metric: "Cross-module adoption", why: "Tests the core promise of replacing separate tools.", method: "Count active modules per organization over time." },
  ],
};

const tatizo: Project = {
  slug: "tatizo",
  kind: "product",
  client: "Tatizo",
  title: "One Operating System for the Whole Business",
  category: "Product Design",
  image: p("cover-mockup"),
  coverShowsBrand: true,
  stats: [
    { value: "12", label: "Workspace modules" },
    { value: "6", label: "Permission actions" },
    { value: "440+", label: "Desktop frames" },
    { value: "470+", label: "Mobile frames" },
  ],
  summary: "A web and mobile platform unifying documents, people, finance, projects, analytics, facilities, inventory and team communication.",
  role: "UI/UX design",
  meta: [
    { label: "Client", value: "Tatizo" },
    { label: "Industry", value: "Business Operations Software" },
    { label: "Role", value: "UI/UX design" },
    { label: "Platform", value: "Web and mobile" },
  ],
  ...legacyBlank(p("home-admin")),
  product: tatizoCase,
  retrospective,
  cover: {
    src: p("cover-mockup"),
    alt: "Tatizo on a laptop resting on dark sculpted rock",
    tone: "dark",
    glow: "#0b7566",
  },
};

export default tatizo;
