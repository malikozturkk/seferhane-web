"use client";

import { ArrowUpRight, Check, Plus, Sparkles } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { addons, monthlyPriceFor, type Plan } from "@/content/pricing";
import { cx, formatTRY } from "@/lib/format";
import { usePricing } from "./PricingProvider";
import styles from "./PriceCard.module.css";

export function PriceCard({ plan }: { plan: Plan }) {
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
          BÜYÜYEN EKİPLERİN PAKETİ
        </span>
      )}
      <div className={styles.content}>
        <span className={styles.capacity}>{plan.capacity}</span>
        <h2 className={styles.name}>{plan.name}</h2>
        <p className={styles.label}>{plan.label}</p>
        <div className={styles.amount}>
          {monthlyPrice !== null ? (
            <>
              <strong>{formatTRY(monthlyPrice)}</strong>
              <span>/ ay</span>
            </>
          ) : (
            <strong className={styles.customPrice}>Birlikte planlayalım.</strong>
          )}
        </div>
        <span className={styles.billing}>
          {monthlyPrice === null
            ? plan.customPriceNote
            : isAnnual
              ? `Yıllık ${formatTRY(monthlyPrice * 12)} faturalandırılır.`
              : "Aylık faturalandırılır."}
        </span>
        <ContactTrigger
          title={`${plan.name} paketi için görüşelim`}
          className={buttonClassName({
            variant: plan.featured ? "primary" : "outline",
            block: true,
            className: styles.cta,
          })}
        >
          {plan.cta}
          <ArrowUpRight size={16} />
        </ContactTrigger>
        <div className={styles.divider} />
        <span className={styles.included}>PAKETE DAHİL OLANLAR</span>
        <ul className={styles.features}>
          {plan.features.map((feature) => (
            <li key={feature}>
              <Check size={14} />
              {feature}
            </li>
          ))}
          {planAddons.map((addon) => (
            <li key={addon.id}>
              <Plus size={13} />
              {addon.name} eklentisi
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
