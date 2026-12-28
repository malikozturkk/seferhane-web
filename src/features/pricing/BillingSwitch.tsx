"use client";

import { annualSavingsPercent, type BillingCycle } from "@/content/pricing";
import { useMessages } from "@/i18n/client";
import { cx, fill } from "@/lib/format";
import { usePricing } from "./PricingProvider";
import styles from "./BillingSwitch.module.css";

const options: BillingCycle[] = ["monthly", "annual"];

export function BillingSwitch() {
  const { billing: text } = useMessages("pricing");
  const { cycle, setCycle } = usePricing();

  return (
    <div className={styles.switch} role="group" aria-label={text.label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={cycle === option}
          className={cx(styles.option, cycle === option && styles.active)}
          onClick={() => setCycle(option)}
        >
          {text[option]}
          {option === "annual" && (
            <span className={styles.badge}>{fill(text.savings, { percent: annualSavingsPercent })}</span>
          )}
        </button>
      ))}
    </div>
  );
}
