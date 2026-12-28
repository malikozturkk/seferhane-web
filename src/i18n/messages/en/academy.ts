import type { Messages } from "..";

export const academy: Messages["academy"] = {
  metaTitle: "Academy · User guide",
  metaDescription:
    "Step-by-step user guide to the Seferhane panel: setup, trips, documents, fleet, customers, invoices and reports, with real screenshots.",
  guideMetaTitle: "{title} · Academy",
  panelLanguageNote:
    "The Seferhane panel is currently in Turkish, and so are the screenshots. Button and menu names appear in bold exactly as you see them on screen, with the English meaning next to them.",
  hero: {
    label: "Seferhane Academy",
    title: "Learn Seferhane step by step.",
    lead: "Every module of the panel, from your first sign-in to the month-end report, with real screenshots. Each guide explains what a feature is for, how to use it and when you need it.",
    start: "Start the setup",
    count: "{guides} guides, {categories} categories",
  },
  setup: {
    title: "Starting from scratch? Follow this order",
    description:
      "After four stages your panel is set up and your first trip is ready to invoice. Mark each guide as done when you finish it, and pick up where you left off.",
  },
  all: {
    title: "All guides",
    description: "Modules are grouped in the same order as the menu in the panel.",
  },
  routines: {
    title: "What to check, and when?",
    description: "The guides people return to most often once setup is complete.",
  },
  help: {
    title: "Didn’t find what you were looking for?",
    text: "Tell us where you got stuck; our team will complete the setup and your first trip together with you.",
    contactTitle: "How can we help you?",
    action: "Write to us",
  },
  article: {
    breadcrumb: "Breadcrumb",
    academy: "Academy",
    readingTime: "{minutes} min read",
    updated: "Updated: {date}",
    summary: "At a glance",
    purpose: "What is it for?",
    when: "When do you need it?",
    who: "Who uses it?",
    place: "Where is it in the panel?",
    plan: "Which plan includes it?",
    before: "Before you start",
    neighbours: "Previous and next guides",
    previous: "Previous",
    next: "Next",
    related: "Related guides",
    tip: "Tip",
    info: "Note",
    warning: "Important",
    table: "Table: {columns}",
  },
};

export const guides: Messages["guides"] = {
  menu: {
    academy: "Academy",
    guides: "Guides",
    search: "Search guides",
    close: "Close menu",
    completed: "completed",
  },
  toc: "On this page",
  search: {
    trigger: "What would you like to do?",
    label: "Search the guides",
    close: "Close search",
    results: "Search results",
    failed: "Search could not be opened. Refresh the page and try again.",
    empty: "No guide found for “{query}”. Try a shorter word, such as “document” or “vehicle”.",
    popular: "Popular searches",
    suggestions: ["create trip", "renew document", "invoice", "invite user", "advance", "quote"],
  },
  complete: {
    question: "Have you finished this step?",
    done: "You have completed this guide.",
    note: "Your progress is stored in this browser, so you can see where you left off.",
    mark: "Mark as done",
    marked: "Done",
  },
  progress: {
    label: "Setup progress",
    done: "{done} of {total} steps done",
    total: "{total} steps in total",
    resume: "Continue: {title}",
    completed: "Done",
  },
  shot: {
    enlarge: "Enlarge image: {alt}",
    hint: "Enlarge",
    close: "Close",
  },
};
