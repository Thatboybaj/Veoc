import { media } from "../site";
import { legacyBlank } from "./stub";
import type { ProductCase, Project, Retrospective } from "./types";

const p = (file: string) => media(`cases/valued-logic/${file}.webp`);

const img = {
  dashboard: { src: p("dashboard"), alt: "Valued Logic desktop dashboard with sales, shift status, notifications, pending actions and quick actions" },
  webDashboard: { src: p("web-dashboard"), alt: "Valued Logic web dashboard with bank balance, revenue, expenses, margin, notifications and pending approvals" },
  legacy: { src: p("legacy-users"), alt: "The earlier Windows interface: a modal user register with a data grid, inline form and stacked command buttons, with its records masked" },
  userForm: { src: p("user-form"), alt: "Redesigned Add New User form inside the Master Data module with a single clear column of fields" },
  stock: { src: p("stock-levels"), alt: "Stock Levels screen with low stock totals and each product’s quantity across warehouses and stores" },
  purchaseOrder: { src: p("purchase-order"), alt: "New Purchase Order form with supplier lookup, product entry, line items and a live tax summary" },
  transfer: { src: p("stock-transfer"), alt: "Warehouse to store transfer form showing available quantity, low stock threshold and remaining stock" },
  approval: { src: p("expense-approval"), alt: "Expense voucher review showing the approval threshold, amount exceeded, line items and approve or reject actions" },
  accounting: { src: p("accounting-report"), alt: "Accounting report with financial summary cards, profit and loss chart, category split and transaction table" },
  sales: { src: p("sales"), alt: "Sales overview with revenue cards, terminal status and a receipt table by cashier and payment type" },
  shift: { src: p("shift-closing"), alt: "Shift Closing table comparing terminal sales and cash variance, with balanced, discrepancy and critical statuses" },
  logs: { src: p("system-logs"), alt: "System Logs table recording user, role, action, affected module, device and status" },
  empty: { src: p("state-empty"), alt: "General Customers empty state explaining that profiles appear once customers are registered" },
  noResults: { src: p("state-no-results"), alt: "POS Records no results state prompting the user to adjust search filters" },
  mobileDashboard: { src: p("mobile-dashboard"), alt: "Valued Logic dashboard on mobile with stacked balance, revenue and expense cards" },
  mobileStock: { src: p("mobile-stock"), alt: "Stock Levels on mobile with summary cards above a condensed product list" },
};

const valuedLogicCase: ProductCase = {
  accent: "#265D75",
  tint: "#E6FAFD",
  deep: "#154255",
  on: "paper",
  tagline: "One operating system for selling, stocking, paying and reconciling a business",
  hero: img.webDashboard,
  about: {
    label: "About Project",
    body: "Valued Logic is a business management and point of sale system. The file pairs a redesigned desktop app for daily back-office work with a responsive web app for oversight, covering master data, inventory, banking, finance, customers, reporting and system configuration.",
  },
  facts: [
    { value: "8", label: "Desktop modules" },
    { value: "5", label: "Web app modules" },
    { value: "270+", label: "Desktop app frames" },
    { value: "90+", label: "Mobile web frames" },
  ],
  modules: {
    label: "Modules",
    title: "Every operational record, in one structure",
    body: "The desktop navigation groups the system by the kind of work being done. The web app narrows that surface to what someone needs when reviewing the business away from a terminal.",
    items: [
      { name: "Dashboard", body: "Surface sales, shift status, alerts and pending work." },
      { name: "Master Data", body: "Define company details, products, wallets, suppliers and users." },
      { name: "Inventory", body: "Run purchasing, returns, transfers, adjustments and racking." },
      { name: "Banking", body: "Manage accounts, fund transfers, withdrawals and statements." },
      { name: "Finances", body: "Handle expense vouchers, supplier payments and customer receipts." },
      { name: "Customers", body: "Maintain general, credit and loyalty customer records." },
      { name: "Report", body: "Review POS records, sales performance, accounting and logs." },
      { name: "Settings", body: "Configure terminals, taxes, units, warehouses, messaging and backups." },
    ],
  },
  process: {
    label: "Process",
    title: "How a senior team would shape it",
    body: "Replacing a system people already run a business on is a continuity problem first and a visual problem second.",
    stages: [
      { name: "Audit", items: ["Legacy screen inventory", "Role and task mapping", "Financial control points"] },
      { name: "Structure", items: ["Eight-module architecture", "Desktop and web split", "Shared record patterns"] },
      { name: "Product Design", items: ["Stock movement flows", "Approval flows", "Shift reconciliation"] },
      { name: "Hardening", items: ["Empty and no-result states", "Mobile and tablet layouts", "Token-based design system"] },
    ],
  },
  flows: [
    {
      label: "Modernizing the Core",
      title: "From crowded windows to a clear workspace",
      body: "The file keeps screenshots of the earlier Windows interface, where a register, its form and its commands compete inside one modal. The redesign moves the same job into a persistent module layout, with one focused form and a single primary action.",
      steps: ["Open the module", "Choose the record", "Complete the form", "Save the change"],
      desktop: [img.legacy, img.userForm, img.dashboard],
    },
    {
      label: "Inventory",
      title: "Show where stock is before anyone moves it",
      body: "Stock can sit across warehouses and stores, so quantities are shown by location. Purchase and transfer forms keep availability, thresholds and running totals beside the entry, so a person can catch a bad quantity before it becomes a bad record.",
      steps: ["Check stock", "Raise an order", "Transfer between sites", "Review remaining quantity"],
      desktop: [img.stock, img.purchaseOrder, img.transfer],
      mobile: [img.mobileStock],
    },
    {
      label: "Financial Control",
      title: "Put the reason for approval on the page",
      body: "When an expense passes its limit, the voucher states the threshold, the excess and the required approver above the detail. The reviewer can read the context, inspect each line and decide from one screen, while reports carry the same records into a wider financial view.",
      steps: ["Submit a voucher", "Flag the threshold", "Review the lines", "Approve or reject"],
      desktop: [img.approval, img.accounting],
    },
    {
      label: "Sales and Accountability",
      title: "Close every shift with a clear account",
      body: "Sales views connect receipts to cashiers, terminals and payment types. Shift Closing compares expected and recorded activity and labels each variance, while system logs retain who did what, where and in which module.",
      steps: ["Track sales", "Close the shift", "Investigate variance", "Audit the log"],
      desktop: [img.sales, img.shift, img.logs],
    },
  ],
  states: {
    label: "System States",
    title: "Clear answers when there is nothing to show",
    body: "An operations tool is often opened before data exists or with filters too narrow to match. The file separates those situations, so an empty workspace and an unsuccessful search each explain what happened and what to do next.",
    items: [
      { name: "No records yet", image: { src: img.empty.src, alt: img.empty.alt } },
      { name: "No search results", image: { src: img.noResults.src, alt: img.noResults.alt } },
      { name: "Approval required", image: { src: img.approval.src, alt: img.approval.alt } },
    ],
  },
  system: {
    label: "Design System",
    title: "A calm, semantic language for operational data",
    colors: [
      { name: "Primary 700", hex: "#154255", note: "Active navigation and primary actions" },
      { name: "Primary", hex: "#265D75", note: "Links, icons and emphasis" },
      { name: "Primary 100", hex: "#E6FAFD", note: "Selected surfaces" },
      { name: "Surface", hex: "#F6F6F6", note: "Application background" },
      { name: "Success", hex: "#026525", note: "Balanced and completed" },
      { name: "Error", hex: "#A82E20", note: "Overdue, rejected and critical" },
    ],
    typeFamily: "Geist",
    typeNote: "Geist carries the product screens from 36 px headings to 12 px captions in regular and medium weights, keeping dense tables and financial figures legible.",
  },
  responsive: {
    label: "Responsive",
    title: "The business, readable from anywhere",
    body: "The web app has dedicated mobile layouts. Summary cards stack first and wide tables become condensed lists, so an owner or manager can check the position of the business without a desktop terminal.",
    pairs: [
      { desktop: img.webDashboard, mobile: img.mobileDashboard },
      { desktop: img.stock, mobile: img.mobileStock },
    ],
  },
  closing: {
    title: "Modernizing a system your business depends on?",
    body: "We redesign complex operational software so teams gain clarity without losing the control they rely on.",
  },
};

const retrospective: Retrospective = {
  disclaimer: "This is a strategic retrospective. It explains the reasoning a senior product team would apply to this brief, read from the Figma file. It does not report research findings or measured results. Names, messages and metrics in the screens are sample interface data, and personal details have been masked.",
  basis: [
    "The Valued Logic Figma file and its module structure",
    "Screenshots of the earlier Windows interface kept in the file",
    "Desktop, web and mobile frames across the core operational flows",
    "The file’s color and type variables",
  ],
  problem: {
    title: "Modernizing a system the business cannot pause",
    body: "A business management system sits underneath daily trade. Sales, stock, supplier payments, bank movements and staff activity all pass through it, and each record affects another. The earlier interface visible in the file places grids, forms and commands inside crowded modal windows, which asks operators to hold too much in their heads. The redesign had to make a very broad product easier to navigate while preserving the controls, terminology and data relationships that existing operations depend on, then extend that clarity to managers working outside the desktop app.",
  },
  whyItMattered: {
    body: "In operational software, a small interface error can become a stock discrepancy, an incorrect payment or a shift that will not reconcile.",
    stakes: [
      "Inaccurate stock movements distort purchasing and sales decisions",
      "Weak approval visibility lets spending pass without proper review",
      "Unclear shift records make cash differences harder to resolve",
      "A disruptive redesign could slow teams who rely on established routines",
    ],
  },
  approach: {
    title: "Preserve the logic, redesign the experience",
    body: "A senior team would treat the existing product as a map of real operations, then remove the interface friction without flattening the business rules underneath.",
    steps: [
      { name: "Inventory the system", body: "Catalog each legacy function, record type and role before changing structure." },
      { name: "Group by work", body: "Organize features into stable modules that match how operations are run." },
      { name: "Standardize records", body: "Reuse list, detail, form and status patterns across every module." },
      { name: "Expose controls", body: "Show thresholds, variances and audit trails at the moment of decision." },
      { name: "Split by context", body: "Keep full operations on desktop and focus web on oversight and approvals." },
    ],
  },
  principles: [
    { name: "Consistency and standards", source: "Nielsen’s heuristics", application: "Repeated list, form and status patterns make a new module feel familiar." },
    { name: "Error prevention", source: "Nielsen’s heuristics", application: "Transfer forms show available and remaining stock before a quantity is committed." },
    { name: "Visibility of system status", source: "Nielsen’s heuristics", application: "Status labels show whether shifts, payments and records are balanced, pending or critical." },
    { name: "Progressive disclosure", application: "Dashboards summarize the business, while vouchers and reports open the detail when needed." },
  ],
  decisions: [
    {
      decision: "Replace modal registers with a persistent module layout",
      rationale: "Keeping navigation in view preserves orientation in a product with many connected records.",
      evidence: "The legacy user register is a crowded modal, while Add New User sits inside the Master Data navigation.",
      image: img.userForm,
    },
    {
      decision: "Show stock by location",
      rationale: "A single total hides whether goods are actually available where they are needed.",
      evidence: "Stock Levels lists warehouse and store quantities as labeled chips on each product row.",
      image: img.stock,
    },
    {
      decision: "Calculate the consequence inside the transfer",
      rationale: "Seeing the remaining balance helps operators catch a mistake before it is recorded.",
      evidence: "The transfer form shows available quantity, low stock threshold and remaining after transfer.",
      image: img.transfer,
    },
    {
      decision: "Explain why an approval is needed",
      rationale: "A reviewer can make a better decision when the rule and its breach are explicit.",
      evidence: "The expense voucher leads with its threshold, excess amount and required approver.",
      image: img.approval,
    },
    {
      decision: "Make shift variance a first-class status",
      rationale: "Reconciliation depends on exceptions being easy to find among routine closes.",
      evidence: "Shift Closing pairs a variance column with balanced, discrepancy, critical and in review labels.",
      image: img.shift,
    },
  ],
  tradeoffs: [
    {
      chose: "A focused web app for oversight",
      over: "Reproducing every desktop function in the browser",
      because: "It keeps remote decisions simple, though some operational tasks remain tied to the desktop app.",
    },
    {
      chose: "Dense, table-led records",
      over: "Simplified card layouts throughout",
      because: "Operators need to compare many rows quickly, at the cost of a steeper first impression.",
    },
    {
      chose: "Familiar business terminology",
      over: "Renaming concepts for a more modern tone",
      because: "Continuity protects existing users during migration, even where a label could be friendlier.",
    },
  ],
  measureNext: [
    { metric: "Task time on core records", why: "Tests whether the new structure reduces effort on frequent work.", method: "Compare timed purchase, transfer and voucher tasks against the legacy flow." },
    { metric: "Stock correction frequency", why: "Shows whether inline quantity context prevents entry errors.", method: "Track adjustments made soon after transfers and purchase entries." },
    { metric: "Approval turnaround", why: "Reveals whether reviewers have enough context to decide quickly.", method: "Measure time from voucher submission to approval or rejection." },
    { metric: "Shift variance resolution", why: "Indicates whether exceptions are visible and actionable.", method: "Track time from a flagged shift to a resolved status." },
    { metric: "Migration support requests", why: "Highlights where the redesign breaks established habits.", method: "Tag support issues by module during rollout." },
  ],
};

const valuedLogic: Project = {
  slug: "valued-logic",
  kind: "product",
  client: "Valued Logic",
  title: "Rebuilding a Business Management System Around Daily Operations",
  category: "Product Design",
  image: p("cover"),
  coverShowsBrand: true,
  stats: [
    { value: "8", label: "Desktop modules" },
    { value: "5", label: "Web app modules" },
    { value: "270+", label: "Desktop app frames" },
    { value: "90+", label: "Mobile web frames" },
  ],
  summary: "A desktop app redesign and responsive web app for managing sales, inventory, finance, customers and daily accountability.",
  role: "UI/UX design",
  meta: [
    { label: "Client", value: "Valued Logic" },
    { label: "Industry", value: "Business Management Software" },
    { label: "Role", value: "UI/UX design" },
    { label: "Platform", value: "Desktop, web and mobile web" },
  ],
  ...legacyBlank(p("web-dashboard")),
  product: valuedLogicCase,
  retrospective,
  cover: {
    src: p("cover"),
    alt: "Valued Logic web dashboard on a deep blue background",
    tone: "dark",
    glow: "#265D75",
  },
};

export default valuedLogic;
