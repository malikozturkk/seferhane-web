"use client";

import { ArrowUpRight, Check, Plus, Sparkles } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { addons, monthlyPriceFor, type Plan } from "@/content/pricing";
import { useLocale, useMessages } from "@/i18n/client";
import { cx, fill, formatTRY } from "@/lib/format";
import { usePricing } from "./PricingProvider";
import styles from "./PriceCard.module.css";

export function PriceCard({ plan }: { plan: Plan }) {
  const locale = useLocale();
  const { plans, card: text, addons: addonTexts, customPriceNote } = useMessages("pricing");
  const { name, label, capacity, cta, features } = plans[plan.id];
  const { cycle, selectedAddons, addonTotal } = usePricing();
  const isAnnual = cycle === "annual";
  const extras = plan.acceptsAddons ? addonTotal : 0;
  const monthlyPrice =
    plan.annualMonthlyPrice === null ? null : monthlyPriceFor(plan.annualMonthlyPrice + extras, cycle);
  const planAddons = plan.acceptsAddons ? addons.filter((addon) => selectedAddons.includes(addon.id)) : [];

  return (
    <div className={cx(styles.card, plan.featured && styles.featured)}>
      {plan.featured && (
        <span className={styles.popular}>
          <Sparkles size={12} />
          {text.popular}
        </span>
      )}
      <div className={styles.content}>
        <span className={styles.capacity}>{capacity}</span>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.label}>{label}</p>
        <div className={styles.amount}>
          {monthlyPrice !== null ? (
            <>
              <strong>{formatTRY(monthlyPrice, locale)}</strong>
              <span>{text.perMonth}</span>
            </>
          ) : (
            <strong className={styles.customPrice}>{text.custom}</strong>
          )}
        </div>
        <span className={styles.billing}>
          {monthlyPrice === null
            ? customPriceNote
            : isAnnual
              ? fill(text.billedAnnually, { amount: formatTRY(monthlyPrice * 12, locale) })
              : text.billedMonthly}
        </span>
        <ContactTrigger
          title={fill(text.contactTitle, { plan: name })}
          className={buttonClassName({
            variant: plan.featured ? "primary" : "outline",
            block: true,
            className: styles.cta,
          })}
        >
          {cta}
          <ArrowUpRight size={16} />
        </ContactTrigger>
        <div className={styles.divider} />
        <span className={styles.included}>{text.included}</span>
        <ul className={styles.features}>
          {features.map((feature) => (
            <li key={feature}>
              <Check size={14} />
              {feature}
            </li>
          ))}
          {planAddons.map((addon) => (
            <li key={addon.id}>
              <Plus size={13} />
              {fill(text.addon, { addon: addonTexts.items[addon.id].name })}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
