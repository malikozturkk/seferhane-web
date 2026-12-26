"use client";

import { useState } from "react";
import { toE164 } from "@/lib/phone";

export const fleetSizes = ["10 araca kadar", "10–50 araç", "50+ araç"] as const;

export type DemoRequest = {
  name: string;
  email: string;
  phone: string;
  company: string;
  fleet: (typeof fleetSizes)[number];
};

const emptyRequest: DemoRequest = {
  name: "",
  email: "",
  phone: "",
  company: "",
  fleet: "10–50 araç",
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

export type SubmitResult = { ok: true } | { ok: false; message: string };

/** Sends the demo request to the backend. Never throws; returns a friendly result. */
export async function submitDemoRequest(request: DemoRequest): Promise<SubmitResult> {
  if (!toE164(request.phone))
    return { ok: false, message: "Lütfen telefon numaranızı ülke koduyla birlikte eksiksiz girin." };
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: request.name,
        email: request.email,
        phone: toE164(request.phone),
        company: request.company,
        fleetSize: request.fleet,
      }),
    });
    if (response.ok) return { ok: true };
    if (response.status === 429)
      return { ok: false, message: "Çok fazla deneme yapıldı. Lütfen bir süre sonra tekrar deneyin." };
    const problem = (await response.json().catch(() => null)) as { detail?: string } | null;
    return {
      ok: false,
      message: problem?.detail ?? "Talebiniz gönderilemedi. Lütfen daha sonra tekrar deneyin.",
    };
  } catch {
    return {
      ok: false,
      message: "Bağlantı kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.",
    };
  }
}
