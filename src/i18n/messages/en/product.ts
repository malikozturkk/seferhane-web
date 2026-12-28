import type { Messages } from "..";

export const product: Messages["product"] = {
  metaTitle: "Product",
  overline: "MORE THAN SOFTWARE. A WAY OF WORKING.",
  title: "The shared work hub\n*for your operation.*",
  description:
    "{count} connected modules. Your office team and your customers.\nOn the same page from the first plan to the last document.",
  demo: "Request a demo",
  contactTitle: "Let’s talk about the right solution for your company",
  secondaryAction: "See the plans",
  showcase: {
    label: "Product views",
    dashboard: "Operations view",
    documents: "Documents & compliance",
    profit: "Cost & profitability",
    note: "Same data, connected screens.",
    contact: "Contact us for a demo account",
  },
  catalogue: {
    overline: "FOR YOUR ENTIRE OPERATION",
    title: "The parts you need.\nNever disconnected.",
    description: "Start with core operations. Grow with commercial, compliance, external and analytics capabilities.",
  },
  core: {
    title: "Strengths built into the core plan.",
    text: "Trip closing with information sent over WhatsApp (fuel, mileage, advance reconciliation) · Expiry rule engine with 30/15/7-day alerts · Suitability & conflict checks at assignment · Document collection from customers by magic link · Automatic task creation · Account balances and due date alerts · Periodic costs per vehicle and a service plan · Excel/CSV import and export · Activity and audit log.",
  },
  scope: {
    title: "As clear about what we don’t do as what we do.",
    text: "Seferhane prepares your invoices; it does not issue them or keep your accounting books. It is not GPS tracking, route optimisation or warehouse management, and subcontractor management is out of scope. Drivers use no app: information arrives over WhatsApp and the office enters it in the panel. Seferhane is the connected work hub of your operation.",
  },
};

export const modules: Messages["modules"] = {
  filterLabel: "Module groups",
  all: "All modules",
  groups: {
    operations: "Operations",
    compliance: "Compliance & documents",
    resources: "Resources",
    commercial: "Commercial",
    management: "Management",
    system: "System",
  },
  phases: {
    mvp: "Core version · MVP",
    phase2: "Phase 2",
    phase3: "Phase 3",
  },
  items: {
    dashboard: { name: "Overview", description: "The pulse of your operation on a single screen." },
    planning: { name: "Trip planning", description: "The right load, the right vehicle, the right time." },
    operations: { name: "Trip files", description: "All your operations, from departure to the last document." },
    documents: {
      name: "Documents & compliance",
      description: "Every document in place, every trip safely on the road.",
    },
    quality: { name: "Quality & audits", description: "An operation that is always ready for an audit." },
    fleet: { name: "Fleet & maintenance", description: "The health, capacity and full history of your fleet." },
    people: {
      name: "Employees & HR",
      description: "Your drivers and office team; documents, assigned vehicles and personnel details together.",
    },
    customers: { name: "Customers & quotes", description: "From customer relationships to accepted quotes." },
    costs: {
      name: "Cost & profitability",
      description: "See the cost of every trip and the result of every decision.",
    },
    invoices: { name: "Invoicing & collections", description: "From complete paperwork to complete invoice preparation." },
    ledger: {
      name: "Account balances",
      description: "Who owes whom, how much, and when it is due — on one screen.",
    },
    tasks: { name: "Tasks & workflow", description: "Every job has an owner, every step has a deadline." },
    claims: { name: "Claims & complaints", description: "The whole process under control, from first report to resolution." },
    messages: { name: "Announcements", description: "What your team needs to see, sent to everyone as a notification." },
    reports: { name: "Reports & analytics", description: "Turn your data into the next right decision." },
    automation: { name: "Automation", description: "Leave repetitive work to rules and your time to the operation." },
    portal: { name: "Customer portal", description: "A transparent, secure workspace for your customers." },
    settings: { name: "Settings & users", description: "Adapt Seferhane to the way your company works." },
  },
};
