"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLocale, useMessages } from "@/i18n/client";
import { defaultLocale, type Locale } from "@/i18n/config";
import {
  DEFAULT_PHONE_COUNTRY,
  formatNational,
  parsePhone,
  phoneCountry,
  phoneFlag,
  PHONE_COUNTRIES,
  type PhoneCountry,
} from "@/lib/phone";
import styles from "./ContactModal.module.css";

type PhoneFieldProps = {
  /** `+<dial><digits>`; complete numbers are E.164. */
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
};

/** `lib/phone.ts` (shared with the panel) names the countries in Turkish; other languages come from the browser. */
const countryName = ({ iso, name }: PhoneCountry, locale: Locale) =>
  locale === defaultLocale ? name : (new Intl.DisplayNames(locale, { type: "region" }).of(iso) ?? name);

/** Country code + national number laid out while typing (532 123 45 67). */
export function PhoneField({ value, onChange, required }: PhoneFieldProps) {
  const locale = useLocale();
  const text = useMessages("contact");
  const [chosen, setChosen] = useState(DEFAULT_PHONE_COUNTRY);
  const parsed = value ? parsePhone(value, chosen) : undefined;
  const country = parsed?.country ?? phoneCountry(chosen) ?? PHONE_COUNTRIES[0];
  const national = parsed?.national ?? "";
  const compose = (dial: string, digits: string) => (digits ? `+${dial}${digits}` : "");

  return (
    <div className={styles.phone}>
      <span className={styles.country}>
        <span aria-hidden="true">
          {phoneFlag(country.iso)} +{country.dial}
        </span>
        <ChevronDown size={12} aria-hidden="true" />
        <select
          aria-label={text.countryCode}
          value={country.iso}
          onChange={(event) => {
            const next = phoneCountry(event.target.value) ?? country;
            setChosen(next.iso);
            onChange(compose(next.dial, national.slice(0, next.max)));
          }}
        >
          {PHONE_COUNTRIES.map((c) => (
            <option key={c.iso} value={c.iso}>
              {phoneFlag(c.iso)} +{c.dial} {countryName(c, locale)}
            </option>
          ))}
        </select>
      </span>
      <input
        aria-label={text.phone}
        required={required}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={formatNational(national, country)}
        placeholder={country.mask.replace(/#/g, "x")}
        onChange={(event) => {
          const raw = event.target.value;
          if (raw.trim().startsWith("+") || raw.replace(/\D/g, "").startsWith("00")) {
            const pasted = parsePhone(raw, country.iso);
            if (pasted) {
              setChosen(pasted.country.iso);
              return onChange(compose(pasted.country.dial, pasted.national.slice(0, pasted.country.max)));
            }
          }
          let digits = raw.replace(/\D/g, "");
          if (!country.keepZero) digits = digits.replace(/^0+/, "");
          onChange(compose(country.dial, digits.slice(0, country.max)));
        }}
      />
    </div>
  );
}
