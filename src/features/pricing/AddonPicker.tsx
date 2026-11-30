"use client";

import { Check, Plus } from "lucide-react";
import { addons, monthlyPriceFor } from "@/content/pricing";
import { cx, formatTRY } from "@/lib/format";
import { usePricing } from "./PricingProvider";
import styles from "./AddonPicker.module.css";

export function AddonPicker() {
  const { cycle, selectedAddons, toggleAddon } = usePricing();

  return (
    <div className={styles.grid}>
      {addons.map(({ id, name, description, annualMonthlyPrice, icon: Icon }) => {
        const selected = selectedAddons.includes(id);
        return (
          <button
            key={id}
            type="button"
            aria-pressed={selected}
            className={cx(styles.addon, selected && styles.selected)}
            onClick={() => toggleAddon(id)}
          >
            <span className={styles.icon}>
              <Icon size={23} />
            </span>
            <div>
              <h3 className={styles.name}>{name}</h3>
              <p className={styles.description}>{description}</p>
              <strong className={styles.price}>
                +{formatTRY(monthlyPriceFor(annualMonthlyPrice, cycle))}
                <small>/ ay</small>
              </strong>
            </div>
            <span className={styles.checkbox}>{selected ? <Check size={13} /> : <Plus size={13} />}</span>
          </button>
        );
      })}
    </div>
  );
}
