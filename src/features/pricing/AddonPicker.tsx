"use client";

import { Check, Plus } from "lucide-react";
import { addons, monthlyPriceFor } from "@/content/pricing";
import { useLocale, useMessages } from "@/i18n/client";
import { cx, formatTRY } from "@/lib/format";
import { usePricing } from "./PricingProvider";
import styles from "./AddonPicker.module.css";

export function AddonPicker() {
  const locale = useLocale();
  const text = useMessages("pricing");
  const { cycle, selectedAddons, toggleAddon } = usePricing();

  return (
    <div className={styles.grid}>
      {addons.map(({ id, annualMonthlyPrice, icon: Icon }) => {
        const { name, description } = text.addons.items[id];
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
                +{formatTRY(monthlyPriceFor(annualMonthlyPrice, cycle), locale)}
                <small>{text.card.perMonth}</small>
              </strong>
            </div>
            <span className={styles.checkbox}>{selected ? <Check size={13} /> : <Plus size={13} />}</span>
          </button>
        );
      })}
    </div>
  );
}
