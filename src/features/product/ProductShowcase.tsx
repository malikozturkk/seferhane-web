"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck, LayoutDashboard, ShieldCheck, TrendingUp } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ProductPreview } from "@/components/product-preview/ProductPreview";
import type { PreviewVariant } from "@/components/product-preview/previewContent";
import { Container } from "@/components/ui/Container";
import { useMessages } from "@/i18n/client";
import { cx } from "@/lib/format";
import styles from "./ProductShowcase.module.css";

const views = [
  { id: "dashboard", icon: LayoutDashboard },
  { id: "documents", icon: ShieldCheck },
  { id: "profit", icon: TrendingUp },
] satisfies { id: PreviewVariant; icon: typeof LayoutDashboard }[];

export function ProductShowcase() {
  const { contactTitle, showcase: text } = useMessages("product");
  const preview = useMessages("preview");
  const [view, setView] = useState<PreviewVariant>("dashboard");

  return (
    <Container as="section" size="narrow" id="onizleme">
      <div className={styles.tabs} role="tablist" aria-label={text.label}>
        {views.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            className={cx(styles.tab, view === id && styles.active)}
            onClick={() => setView(id)}
          >
            <Icon size={17} />
            {text[id]}
          </button>
        ))}
      </div>
      <div className={styles.stage}>
        <ProductPreview text={preview} variant={view} size="showcase" />
      </div>
      <div className={styles.footer}>
        <span>
          <CircleCheck size={16} />
          {text.note}
        </span>
        <ContactTrigger title={contactTitle} className={styles.contact}>
          {text.contact}
          <ArrowRight size={15} />
        </ContactTrigger>
      </div>
    </Container>
  );
}
