"use client";

import { useState } from "react";

export const fleetSizes = ["10 araca kadar", "10–50 araç", "50+ araç"] as const;

export type DemoRequest = {
  name: string;
  email: string;
  company: string;
  fleet: (typeof fleetSizes)[number];
};

const emptyRequest: DemoRequest = {
  name: "",
  email: "",
  company: "",
  fleet: "10–50 araç",
};

export function useDemoRequest() {
  const [request, setRequest] = useState<DemoRequest>(emptyRequest);
  const update = <K extends keyof DemoRequest>(key: K, value: DemoRequest[K]) =>
    setRequest((current) => ({ ...current, [key]: value }));
  return { request, update };
}
