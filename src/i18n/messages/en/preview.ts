import type { Messages } from "..";

const weeklyGrowth = "↗ Up on last week";

export const preview: Messages["preview"] = {
  heading: "YOUR OPERATIONS HUB",
  date: "3 November 2026",
  workspace: "Workspace",
  nav: {
    dashboard: "Overview",
    planning: "Trip planning",
    operations: "Trip files",
    documents: "Documents",
    fleet: "Fleet & service",
    costs: "Cost & profit",
  },
  variants: {
    dashboard: {
      title: "Good morning, Muhammet.",
      subtitle: "A new day. Operations on track.",
      metrics: [
        { label: "Today’s trips", value: "5", note: weeklyGrowth },
        { label: "Vehicles on the road", value: "2", note: weeklyGrowth },
        { label: "Weekly gross profit", value: "₺76,600", note: weeklyGrowth },
      ],
    },
    documents: {
      title: "Every document, in place.",
      subtitle: "Deadlines come to you. Alerts arrive before they expire.",
      metrics: [
        { label: "Total documents", value: "58", note: "All tracked for expiry" },
        { label: "Compliance rate", value: "93%", note: "↗ Up on last month" },
        { label: "Expiring soon", value: "2", note: "Renewal task created" },
      ],
    },
    profit: {
      title: "Every penny, visible.",
      subtitle: "A new day. Operations on track.",
      metrics: [
        { label: "Total income", value: "₺311,500", note: weeklyGrowth },
        { label: "Total expenses", value: "₺234,900", note: weeklyGrowth },
        { label: "Gross profit", value: "₺76,600", note: weeklyGrowth },
      ],
    },
  },
  documents: {
    insurance: { name: "Motor liability insurance", status: "5 days left" },
    license: { name: "SRC 4 certificate", status: "15 days left" },
    contract: { name: "Transport contract", status: "Valid" },
  },
  chart: {
    title: "Income & expenses",
    period: "This week",
    alt: "Sample weekly income trend",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  trips: {
    title: "Current trips",
    all: "See all",
    statuses: { onRoad: "On the road", loading: "Loading", planned: "Planned" },
  },
  cities: {
    istanbul: "Istanbul",
    ankara: "Ankara",
    kocaeli: "Kocaeli",
    izmir: "Izmir",
    bursa: "Bursa",
    gaziantep: "Gaziantep",
  },
};
