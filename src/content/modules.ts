import {
  Building2,
  ChartNoAxesCombined,
  ChartPie,
  ClipboardCheck,
  FolderOpen,
  LayoutDashboard,
  ListTodo,
  MessagesSquare,
  PanelsTopLeft,
  ReceiptText,
  Route,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Truck,
  UsersRound,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Messages } from "@/i18n/messages";

type ModuleTexts = Messages["modules"];

export type ModuleGroup = keyof ModuleTexts["groups"];

export const moduleGroups: ModuleGroup[] = [
  "operations",
  "compliance",
  "resources",
  "commercial",
  "management",
  "system",
];

/** Modülün adı ve açıklaması dil sözlüğündeki `modules.items` altındadır. */
export type ProductModule = {
  id: keyof ModuleTexts["items"];
  group: ModuleGroup;
  icon: LucideIcon;
  phase: keyof ModuleTexts["phases"];
};

export const productModules: ProductModule[] = [
  { id: "dashboard", group: "operations", icon: LayoutDashboard, phase: "mvp" },
  { id: "planning", group: "operations", icon: Route, phase: "mvp" },
  { id: "operations", group: "operations", icon: FolderOpen, phase: "mvp" },
  { id: "documents", group: "compliance", icon: ShieldCheck, phase: "mvp" },
  { id: "quality", group: "compliance", icon: ClipboardCheck, phase: "phase2" },
  { id: "fleet", group: "resources", icon: Truck, phase: "mvp" },
  { id: "people", group: "resources", icon: UsersRound, phase: "mvp" },
  { id: "customers", group: "commercial", icon: Building2, phase: "phase2" },
  { id: "costs", group: "commercial", icon: ChartNoAxesCombined, phase: "mvp" },
  { id: "invoices", group: "commercial", icon: ReceiptText, phase: "phase2" },
  { id: "ledger", group: "commercial", icon: Wallet, phase: "mvp" },
  { id: "tasks", group: "management", icon: ListTodo, phase: "mvp" },
  { id: "claims", group: "management", icon: ShieldAlert, phase: "mvp" },
  { id: "messages", group: "management", icon: MessagesSquare, phase: "phase2" },
  { id: "reports", group: "management", icon: ChartPie, phase: "mvp" },
  { id: "automation", group: "management", icon: Workflow, phase: "phase3" },
  { id: "portal", group: "management", icon: PanelsTopLeft, phase: "phase2" },
  { id: "settings", group: "system", icon: Settings2, phase: "mvp" },
];
