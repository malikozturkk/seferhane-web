import { UsersRound, Workflow, type LucideIcon } from "lucide-react";
import type { Messages } from "@/i18n/messages";

type PricingTexts = Messages["pricing"];

export type BillingCycle = "monthly" | "annual";

/**
 * Tüm fiyatlar yıllık ödemedeki ay karşılığı olarak (KDV hariç) tanımlanır.
 * Aylık ödeme bunun 1,5 katıdır; böylece yıllık ödeme her kalemde aynı oranda
 * (%33,3) avantajlıdır — paketlerde ve eklentilerde.
 */
export const MONTHLY_BILLING_MULTIPLIER = 1.5;

/** Seçilen ödeme döneminde ay başına düşen fiyat. */
export const monthlyPriceFor = (annualMonthlyPrice: number, cycle: BillingCycle) =>
  cycle === "annual" ? annualMonthlyPrice : annualMonthlyPrice * MONTHLY_BILLING_MULTIPLIER;

/** Yıllık ödemenin aylık ödemeye göre sağladığı avantaj (%). */
export const annualSavingsPercent = Math.round((1 - 1 / MONTHLY_BILLING_MULTIPLIER) * 100);

/** Fiyatlar ve kurallar; adlar, açıklamalar ve özellikler dil sözlüğündeki `pricing` altındadır. */
export type Plan = {
  id: keyof PricingTexts["plans"];
  /** Yıllık ödemedeki ay karşılığı; Kurumsal pakette fiyat görüşmeyle belirlenir. */
  annualMonthlyPrice: number | null;
  featured?: boolean;
  /** Eklentiler yalnızca bu pakete eklenebilir. */
  acceptsAddons?: boolean;
};

export const plans: Plan[] = [
  { id: "starter", annualMonthlyPrice: 4000 },
  { id: "professional", annualMonthlyPrice: 12000, featured: true, acceptsAddons: true },
  { id: "enterprise", annualMonthlyPrice: null },
];

export type Addon = {
  id: keyof PricingTexts["addons"]["items"];
  annualMonthlyPrice: number;
  icon: LucideIcon;
};

export const addons: Addon[] = [
  { id: "external", annualMonthlyPrice: 3000, icon: UsersRound },
  { id: "analytics", annualMonthlyPrice: 2500, icon: Workflow },
];

export type StarterAddon = {
  id: keyof PricingTexts["starterAddons"]["items"];
  annualMonthlyPrice: number;
};

/** Başlangıç paketine eklenebilen, Profesyonel pakette dahil olan eklentiler. */
export const starterAddons: StarterAddon[] = [
  { id: "commercial", annualMonthlyPrice: 2500 },
  { id: "compliance", annualMonthlyPrice: 2000 },
];
