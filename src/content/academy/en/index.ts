import type { AcademyContent } from "../types";
import { account } from "./account";
import { compliance } from "./compliance";
import { customers } from "./customers";
import { finance } from "./finance";
import { fleet } from "./fleet";
import { gettingStarted } from "./getting-started";
import { management } from "./management";
import { operations } from "./operations";
import { portal } from "./portal";
import { setup } from "./setup";

export const en: AcademyContent = {
  categories: [
    gettingStarted,
    setup,
    operations,
    compliance,
    fleet,
    customers,
    finance,
    management,
    portal,
    account,
  ],
  packageNotes: {
    commercial: "Included in Professional and Enterprise; added to Starter with the Commercial add-on.",
    compliance: "Included in Professional and Enterprise; added to Starter with the Compliance add-on.",
    external: "Included in Enterprise; added to Professional with the External add-on.",
    analytics: "Included in Enterprise; added to Professional with the Analytics & automation add-on.",
  },
  setupStages: [
    {
      title: "Define the company",
      description: "Sign in and enter the company details and document rules.",
      slugs: ["sign-in", "setup-company", "required-documents", "notifications"],
    },
    {
      title: "Add the team and the fleet",
      description: "Users, drivers, vehicles and their documents; import them from Excel if you have a list.",
      slugs: ["setup-users", "setup-data-import", "setup-employees", "setup-vehicles", "upload-documents"],
    },
    {
      title: "Enter the customers",
      description: "Customer cards, agreed prices and open balances.",
      slugs: ["setup-customers", "tariffs", "customer-accounts"],
    },
    {
      title: "Complete the first trip",
      description: "Open the trip, move it forward, close it and send it to invoicing.",
      slugs: ["first-trip", "driver-dispatch", "trip-file", "trip-documents", "trip-costs", "trip-closing", "invoices"],
    },
  ],
  routines: [
    { title: "Every day", description: "For the team that plans and runs the trips", slugs: ["dashboard", "planning", "driver-dispatch", "trip-file", "trip-documents", "tasks"] },
    { title: "Every week", description: "To keep up with approaching deadlines", slugs: ["expiring-documents", "maintenance", "collections", "quotes", "claims"] },
    { title: "At month end", description: "When you close the books and review results", slugs: ["invoices", "account-statement", "trip-profitability", "vehicle-costs", "reports", "driver-performance"] },
  ],
};
