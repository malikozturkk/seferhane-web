import {
  FileText,
  LayoutDashboard,
  Route,
  ShieldCheck,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { Messages } from "@/i18n/messages";

/** Önizlemenin metinleri; örnek veriler aşağıda, yazılar dil sözlüğündeki `preview` altındadır. */
export type PreviewText = Messages["preview"];

export type PreviewVariant = keyof PreviewText["variants"];

export const previewNav: { icon: LucideIcon; id: keyof PreviewText["nav"] }[] = [
  { icon: LayoutDashboard, id: "dashboard" },
  { icon: Route, id: "planning" },
  { icon: FileText, id: "operations" },
  { icon: ShieldCheck, id: "documents" },
  { icon: Truck, id: "fleet" },
  { icon: TrendingUp, id: "costs" },
];

/** Her görünümde menünün seçili satırı. */
export const activeNav: Record<PreviewVariant, keyof PreviewText["nav"]> = {
  dashboard: "dashboard",
  documents: "documents",
  profit: "costs",
};

type PreviewDocument = {
  id: keyof PreviewText["documents"];
  owner: string;
  tone: "warning" | "valid";
};

export const previewDocuments: PreviewDocument[] = [
  { id: "insurance", owner: "34 HZN 614", tone: "warning" },
  { id: "license", owner: "Galip Erdoğan", tone: "warning" },
  { id: "contract", owner: "Anadolu Beyaz Eşya A.Ş.", tone: "valid" },
];

type City = keyof PreviewText["cities"];

type PreviewTrip = {
  number: string;
  customer: string;
  from: City;
  to: City;
  status: keyof PreviewText["trips"]["statuses"];
};

export const previewTrips: PreviewTrip[] = [
  { number: "0842", customer: "Anadolu Beyaz Eşya A.Ş.", from: "istanbul", to: "ankara", status: "onRoad" },
  { number: "0841", customer: "Ege Kimya San.", from: "kocaeli", to: "izmir", status: "loading" },
  { number: "0840", customer: "Marmara Cam San.", from: "bursa", to: "gaziantep", status: "planned" },
];
