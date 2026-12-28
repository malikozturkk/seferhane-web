import { locales, type Locale } from "@/i18n/config";

export const formatTRY = (amount: number, locale: Locale) =>
  `₺${amount.toLocaleString(locales[locale].intl)}`;

/** "2026-12-28" → "28 Aralık 2026" */
export const formatDate = (isoDate: string, locale: Locale) =>
  new Intl.DateTimeFormat(locales[locale].intl, { dateStyle: "long", timeZone: "UTC" }).format(new Date(isoDate));

/** Metindeki {ad} yerlerini doldurur: fill("{n} adım", { n: 3 }) → "3 adım" */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) => String(values[key] ?? placeholder));

export const padStep = (index: number) => String(index + 1).padStart(2, "0");

export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");
