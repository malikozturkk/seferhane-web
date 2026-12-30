import type { Messages } from "..";

export const home: Messages["home"] = {
  metaTitle: "All of your logistics in one hub · Seferhane",
  hero: {
    overline: "THE NEW WAY TO RUN LOGISTICS",
    title: "All your routes\nmeet in\n*one hub.*",
    lead: "From trip planning to proof of delivery, from document compliance to profitability. Manage your entire logistics operation in one place with Seferhane.",
    action: "Move your operation forward",
    contactTitle: "Let’s talk about your operation",
    secondary: "Explore the product",
    assurances: ["Live in 1–2 weeks", "One connected operation", "English and Turkish interface"],
    visualLabel: "YOUR OPERATION, ON TRACK.",
    delivered: "Delivery completed.",
    deliveredText: "POD added to the trip file.",
    stamp: "Plan. Haul. Deliver.",
  },
  segments: {
    intro: "Your fleet may change in size.\n**You stay in control.**",
    owned: "Owned fleets",
    corporate: "Corporate fleets",
    international: "International carriers",
    distribution: "Distribution & 3PL fleets",
  },
  features: {
    overline: "LESS CHAOS. MORE CONTROL.",
    title: "Not separate parts,\nbut one operation that works together.",
    description:
      "Leave scattered spreadsheets, missing paperwork and endless phone calls behind. Every piece of information, right where it belongs.",
    planning: {
      label: "PLANNED",
      title: "Every trip has a plan.",
      text: "Match load, vehicle and driver with a built-in suitability check. Run your day from a single board.",
    },
    documents: {
      label: "IN PLACE",
      title: "No paperwork left on the road.",
      text: "From POD to insurance, every document sits in the file it belongs to. Know about expiry dates before they arrive.",
      insuranceNote: "34 ABC 123 · Expiry tracking",
      proof: "Proof of delivery",
    },
    profit: {
      label: "VISIBLE",
      title: "Know what every trip earns.",
      text: "Capture income and expenses at the source. See your profit while the trip is running, not at month end.",
      amountLabel: "TRIP GROSS PROFIT",
      amount: "₺6,300",
      margin: "+25.7% margin",
    },
  },
  story: {
    photoAlt: "A truck driving along a road between green fields",
    photoLabel: "SAFE TRAVELS.",
    photoText: "Your business is on the road.\nControl is in Seferhane.",
    overline: "RISK IS CAUGHT BEFORE DEPARTURE.",
    title: "Catch fines and document risks\non screen, not on the road.",
    lead: "A vehicle with lapsed insurance, an expired driver certificate, a missed inspection… Seferhane watches every dated document for you, warns you before it expires and keeps risky vehicles off trips. Fines and surprises are caught on the planning screen, not on the road.",
    steps: [
      {
        title: "Deadlines come to you.",
        text: "Alerts and automatic tasks 30, 15 and 7 days ahead for insurance, inspections, driver certificates and every other dated document.",
      },
      {
        title: "Risky assignments are blocked up front.",
        text: "Vehicle and driver documents and time conflicts are checked at the moment of assignment; no trip starts until the “ready to go?” light turns green.",
      },
      {
        title: "Always ready for an audit.",
        text: "Documents live in one versioned archive. On audit day you find the paperwork with a single search instead of digging through folders.",
      },
    ],
    link: "How does document compliance work?",
  },
  academy: {
    overline: "SEFERHANE ACADEMY",
    title: "Feel confident\nfrom your very first trip.",
    text: "Every module of the panel, with real screenshots.\nSetup, trips, documents, fleet, customers and finance.",
    action: "Explore the Academy",
    cardLabel: "SETUP GUIDE",
    cardTitle: "From zero to your first trip,\nstep by step.",
  },
  contactTitle: "Get to know Seferhane",
  secondaryAction: "See the plans",
};
