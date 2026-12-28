"use client";

import { ArrowRight } from "lucide-react";
import { BrandSymbol } from "@/components/brand/BrandSymbol";
import { Button } from "@/components/ui/Button";
import { Overline } from "@/components/ui/Overline";
import { useMessages } from "@/i18n/client";
import { PhoneField } from "./PhoneField";
import { fleetSizes, type DemoRequest } from "./useDemoRequest";
import styles from "./ContactModal.module.css";

type ContactFormProps = {
  title: string;
  request: DemoRequest;
  onChange: <K extends keyof DemoRequest>(key: K, value: DemoRequest[K]) => void;
  onSubmit: () => void;
  submitting: boolean;
  error: string | null;
};

export function ContactForm({ title, request, onChange, onSubmit, submitting, error }: ContactFormProps) {
  const text = useMessages("contact");

  return (
    <>
      <BrandSymbol className={styles.symbol} />
      <Overline className={styles.overline}>{text.overline}</Overline>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.lead}>
        {text.lead}
      </p>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          if (!submitting) onSubmit();
        }}
      >
        <label className={styles.field}>
          {text.name}
          <input
            autoFocus
            required
            autoComplete="name"
            value={request.name}
            onChange={(event) => onChange("name", event.target.value)}
            placeholder={text.namePlaceholder}
          />
        </label>
        <label className={styles.field}>
          {text.email}
          <input
            required
            type="email"
            autoComplete="email"
            value={request.email}
            onChange={(event) => onChange("email", event.target.value)}
            placeholder={text.emailPlaceholder}
          />
        </label>
        <label className={styles.field}>
          {text.phone}
          <PhoneField required value={request.phone} onChange={(value) => onChange("phone", value)} />
        </label>
        <div className={styles.fieldRow}>
          <label className={styles.field}>
            {text.company}
            <input
              required
              autoComplete="organization"
              value={request.company}
              onChange={(event) => onChange("company", event.target.value)}
              placeholder={text.companyPlaceholder}
            />
          </label>
          <label className={styles.field}>
            {text.fleet}
            <select
              value={request.fleet}
              onChange={(event) => onChange("fleet", event.target.value as DemoRequest["fleet"])}
            >
              {fleetSizes.map((size) => (
                <option key={size} value={size}>
                  {text.fleetSizes[size]}
                </option>
              ))}
            </select>
          </label>
        </div>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <Button type="submit" block className={styles.submit} disabled={submitting}>
          {submitting ? text.submitting : text.submit}
          {!submitting && <ArrowRight size={16} />}
        </Button>
        <p className={styles.disclaimer}>
          {text.disclaimer}
        </p>
      </form>
    </>
  );
}
