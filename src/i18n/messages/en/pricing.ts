import type { Messages } from "..";

export const pricing: Messages["pricing"] = {
  metaTitle: "Pricing",
  overline: "TRANSPARENT PRICING. PREDICTABLE GROWTH.",
  title: "Right for your operation.\n*Ready for your growth.*",
  description:
    "As much capacity as you need. Plans that build on each other.\nNo user licence for drivers, no extra charge for the customer portal.",
  contactTitle: "Let’s find the right plan for your company",
  secondaryAction: "Explore the product",
  billing: {
    label: "Billing period",
    monthly: "Monthly billing",
    annual: "Annual billing",
    savings: "Save {percent}%",
  },
  card: {
    popular: "THE PLAN FOR GROWING TEAMS",
    perMonth: "/ month",
    custom: "Let’s plan it together.",
    billedAnnually: "Billed {amount} per year.",
    billedMonthly: "Billed monthly.",
    contactTitle: "Let’s talk about the {plan} plan",
    included: "WHAT’S INCLUDED",
    addon: "{addon} add-on",
  },
  note: "Unlimited driver records and customer portal users in every plan. Prices exclude VAT.",
  plans: {
    starter: {
      name: "Starter",
      label: "The first step to an organised operation.",
      capacity: "Up to 10 vehicles · Small teams",
      cta: "Get started with this plan",
      features: [
        "Capacity for up to 10 vehicles",
        "2 office users",
        "Operations core: overview, trip planning, trip files",
        "Trip closing: POD, receipts, fuel & mileage from WhatsApp, advance reconciliation",
        "Documents & compliance (expiry tracking and alerts), tasks & workflow",
        "Account balances and due date alerts",
        "Fleet, employee and claim records (basic) + vehicle costs",
        "Basic reports, settings & user management",
        "20 GB storage · Email support",
      ],
    },
    professional: {
      name: "Professional",
      label: "Operations and profitability in one hub.",
      capacity: "10–50 vehicles · Growing teams",
      cta: "Get started with this plan",
      features: [
        "Capacity for up to 50 vehicles",
        "10 office users",
        "Everything in Starter",
        "Commercial pack: customers & online quote page, full cost & profitability, invoice preparation & collections",
        "Compliance pack: quality & audits, transit permit quotas, full HR, Claims Pro",
        "200 GB storage",
        "Priority support: email + live phone support during business hours",
      ],
    },
    enterprise: {
      name: "Enterprise",
      label: "A work hub built around your needs.",
      capacity: "50+ vehicles · Large fleets & multiple branches",
      cta: "Contact us for pricing",
      features: [
        "Unlimited vehicles & office users",
        "All feature packs",
        "Multi-branch management",
        "Analytics & automation and customer portal included",
        "1 TB storage",
        "Dedicated account manager",
        "SSO planned · Phase 3",
      ],
    },
  },
  customPriceNote: "A quote tailored to you, from ₺28,000/month with annual billing.",
  addons: {
    overline: "A PLAN THAT GROWS WITH YOU.",
    title: "When you are ready for more.",
    description: "Choose add-ons for your Professional plan.\nThe monthly total above updates instantly.",
    items: {
      external: { name: "External", description: "Customer portal, announcements, service reports." },
      analytics: { name: "Analytics & automation", description: "Advanced reports, rule builder and automation." },
    },
  },
  starterAddons: {
    title: "Are you on the Starter plan?",
    action: "Let’s talk about add-ons",
    contactTitle: "Let’s add to my Starter plan",
    items: { commercial: "Commercial add-on", compliance: "Compliance add-on" },
    price: "{name}: {amount}/month",
    note: "— both are included in the Professional plan.",
  },
  faq: {
    overline: "ANY QUESTIONS LEFT?",
    title: "The details.",
    intro: "Do you have another question?\nWe are happy to talk.",
    action: "Contact us",
    items: [
      {
        question: "Do I need to create users for my drivers?",
        answer:
          "No. Drivers do not sign in to Seferhane; they send photos and information over WhatsApp and your office team adds them to the file. Customer portal users are free in every plan. Pricing is based on vehicle capacity and the number of office users. Trailers do not count towards the number of vehicles.",
      },
      {
        question: "Can I use it if I already have a TMS or accounting software?",
        answer:
          "Yes. Seferhane brings your operations, documents, field work and costs together. It prepares the invoice lines; issuing invoices and accounting stay in your existing ERP. Actual integrations are assessed separately.",
      },
      {
        question: "How do we start? Can I get a demo account?",
        answer:
          "Contact us; our team listens to how your operation works and prepares a demo account for your company. After the demo we plan setup, data migration and training together, and you go live within 1–2 weeks.",
      },
      {
        question: "Can I upgrade my plan later?",
        answer:
          "Yes. You can add the Commercial and Compliance add-ons to the Starter plan, and the External and Analytics & automation add-ons to the Professional plan. When you need more vehicles or office users, you move to the next plan. Add-on prices are shown for the billing period you selected above; with annual billing they come with the same saving as the plans.",
      },
      {
        question: "Are setup and data migration included?",
        answer:
          "Data migration, template setup and training needs are assessed for each company. The one-off setup and data migration fee is between ₺20,000 and ₺60,000, depending on the scope.",
      },
      {
        question: "Do prices include VAT?",
        answer:
          "No. All prices on this page exclude VAT; 20% VAT is added to the invoice. With annual billing the yearly amount is invoiced once; with monthly billing you are invoiced every month.",
      },
    ],
  },
};
