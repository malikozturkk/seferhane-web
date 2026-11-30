"use client";

import { monthlyPriceFor, type PricedItem } from "@/content/pricing";
import { formatTRY } from "@/lib/format";
import { usePricing } from "./PricingProvider";

/** Kalemleri seçili ödeme dönemine göre "Ad: ₺X/ay · ..." biçiminde yazar. */
export function PriceList({ items }: { items: PricedItem[] }) {
  const { cycle } = usePricing();
  return items
    .map((item) => `${item.label}: ${formatTRY(monthlyPriceFor(item.annualMonthlyPrice, cycle))}/ay`)
    .join(" · ");
}
