"use client";

import { monthlyPriceFor, starterAddons } from "@/content/pricing";
import { useLocale, useMessages } from "@/i18n/client";
import { fill, formatTRY } from "@/lib/format";
import { usePricing } from "./PricingProvider";

/** Başlangıç eklentilerini seçili ödeme dönemine göre "Ad: ₺X/ay · ..." biçiminde yazar. */
export function StarterAddonPrices() {
  const locale = useLocale();
  const { starterAddons: text } = useMessages("pricing");
  const { cycle } = usePricing();

  return starterAddons
    .map(({ id, annualMonthlyPrice }) =>
      fill(text.price, {
        name: text.items[id],
        amount: formatTRY(monthlyPriceFor(annualMonthlyPrice, cycle), locale),
      }),
    )
    .join(" · ");
}
