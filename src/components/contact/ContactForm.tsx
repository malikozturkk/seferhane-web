"use client";

import { ArrowRight } from "lucide-react";
import { BrandSymbol } from "@/components/brand/BrandSymbol";
import { Button } from "@/components/ui/Button";
import { Overline } from "@/components/ui/Overline";
import { fleetSizes, type DemoRequest } from "./useDemoRequest";
import styles from "./ContactModal.module.css";

type ContactFormProps = {
  title: string;
  request: DemoRequest;
  onChange: <K extends keyof DemoRequest>(key: K, value: DemoRequest[K]) => void;
  onSubmit: () => void;
};

export function ContactForm({ title, request, onChange, onSubmit }: ContactFormProps) {
  return (
    <>
      <BrandSymbol className={styles.symbol} />
      <Overline className={styles.overline}>HER İYİ OPERASYON BİR SOHBETLE BAŞLAR.</Overline>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.lead}>
        Ekibinize ve çalışma şeklinize uygun Seferhane deneyimini birlikte planlayalım.
      </p>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label className={styles.field}>
          Adınız soyadınız
          <input
            autoFocus
            required
            autoComplete="name"
            value={request.name}
            onChange={(event) => onChange("name", event.target.value)}
            placeholder="Adınız soyadınız"
          />
        </label>
        <label className={styles.field}>
          İş e-posta adresiniz
          <input
            required
            type="email"
            autoComplete="email"
            value={request.email}
            onChange={(event) => onChange("email", event.target.value)}
            placeholder="adiniz@sirketiniz.com"
          />
        </label>
        <div className={styles.fieldRow}>
          <label className={styles.field}>
            Şirket adı
            <input
              required
              autoComplete="organization"
              value={request.company}
              onChange={(event) => onChange("company", event.target.value)}
              placeholder="Şirketiniz"
            />
          </label>
          <label className={styles.field}>
            Filo büyüklüğü
            <select
              value={request.fleet}
              onChange={(event) => onChange("fleet", event.target.value as DemoRequest["fleet"])}
            >
              {fleetSizes.map((size) => (
                <option key={size}>{size}</option>
              ))}
            </select>
          </label>
        </div>
        <Button type="submit" block className={styles.submit}>
          Demo talebini önizle
          <ArrowRight size={16} />
        </Button>
        <p className={styles.disclaimer}>
          Bu prototipte form gönderilmez ve kişisel bilgileriniz kalıcı olarak saklanmaz.
        </p>
      </form>
    </>
  );
}
