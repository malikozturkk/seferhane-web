"use client";

import { annualSavingsPercent, type BillingCycle } from "@/content/pricing";
import { cx } from "@/lib/format";
import { usePricing } from "./PricingProvider";
import styles from "./BillingSwitch.module.css";

const options: { value: BillingCycle; label: string }[] = [
  { value: "monthly", label: "Aylık ödeme" },
  { value: "annual", label: "Yıllık ödeme" },
];

export function BillingSwitch() {
  const { cycle, setCycle } = usePricing();

  return (
    <div className={styles.switch} role="group" aria-label="Ödeme dönemi">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={cycle === option.value}
          className={cx(styles.option, cycle === option.value && styles.active)}
          onClick={() => setCycle(option.value)}
        >
          {option.label}
          {option.value === "annual" && <span className={styles.badge}>%{annualSavingsPercent} avantaj</span>}
        </button>
      ))}
    </div>
  );
}
