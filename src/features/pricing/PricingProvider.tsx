"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { addons, type BillingCycle } from "@/content/pricing";

type PricingContextValue = {
  cycle: BillingCycle;
  setCycle: (cycle: BillingCycle) => void;
  selectedAddons: string[];
  toggleAddon: (id: string) => void;
  /** Seçili eklentilerin yıllık ödemedeki ay karşılığı toplamı. */
  addonTotal: number;
};

const PricingContext = createContext<PricingContextValue | null>(null);

export function PricingProvider({ children }: { children: ReactNode }) {
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const value = useMemo<PricingContextValue>(
    () => ({
      cycle,
      setCycle,
      selectedAddons,
      toggleAddon: (id) =>
        setSelectedAddons((current) =>
          current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
        ),
      addonTotal: addons
        .filter((addon) => selectedAddons.includes(addon.id))
        .reduce((total, addon) => total + addon.annualMonthlyPrice, 0),
    }),
    [cycle, selectedAddons],
  );

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export function usePricing() {
  const context = useContext(PricingContext);
  if (!context) throw new Error("usePricing, PricingProvider içinde kullanılmalıdır.");
  return context;
}
