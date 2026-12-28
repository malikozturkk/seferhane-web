"use client";

import { useState } from "react";
import type { Messages } from "@/i18n/messages";
import { toE164 } from "@/lib/phone";

type FleetSize = keyof Messages["contact"]["fleetSizes"];

/** Talep satış ekibine Türkçe e-postayla gider; filo büyüklüğü sitenin dilinden bağımsız olarak böyle yazılır. */
const fleetSizeValues: Record<FleetSize, string> = {
  small: "10 araca kadar",
  medium: "10–50 araç",
  large: "50+ araç",
};

export const fleetSizes = Object.keys(fleetSizeValues) as FleetSize[];

export type DemoRequest = {
  name: string;
  email: string;
  phone: string;
  company: string;
  fleet: FleetSize;
};

const emptyRequest: DemoRequest = {
  name: "",
  email: "",
  phone: "",
  company: "",
  fleet: "medium",
};

export function useDemoRequest() {
  const [request, setRequest] = useState<DemoRequest>(emptyRequest);
  const update = <K extends keyof DemoRequest>(key: K, value: DemoRequest[K]) =>
    setRequest((current) => ({ ...current, [key]: value }));
  return { request, update };
}

/** Same-origin lead endpoint; Caddy routes seferhane.com/api/v1/contact to the backend. */
const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "/api/v1/contact";

export type SubmitResult = { ok: true } | { ok: false; error: keyof Messages["contact"]["errors"] };

/** Sends the demo request to the backend. Never throws; returns the key of a friendly message. */
export async function submitDemoRequest(request: DemoRequest): Promise<SubmitResult> {
  const phone = toE164(request.phone);
  if (!phone) return { ok: false, error: "phone" };
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: request.name,
        email: request.email,
        phone,
        company: request.company,
        fleetSize: fleetSizeValues[request.fleet],
      }),
    });
    if (response.ok) return { ok: true };
    if (response.status === 400) return { ok: false, error: "invalid" };
    if (response.status === 429) return { ok: false, error: "tooMany" };
    const problem = (await response.json().catch(() => null)) as { code?: string } | null;
    return { ok: false, error: problem?.code === "already_registered" ? "alreadyRegistered" : "failed" };
  } catch {
    return { ok: false, error: "offline" };
  }
}
