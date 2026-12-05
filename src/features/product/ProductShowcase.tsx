"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck, LayoutDashboard, ShieldCheck, TrendingUp } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ProductPreview } from "@/components/product-preview/ProductPreview";
import type { PreviewVariant } from "@/components/product-preview/previewContent";
import { Container } from "@/components/ui/Container";
import { cx } from "@/lib/format";
import styles from "./ProductShowcase.module.css";

const views = [
  { id: "dashboard", label: "Operasyon görünümü", icon: LayoutDashboard },
  { id: "documents", label: "Belge & uyum", icon: ShieldCheck },
  { id: "profit", label: "Maliyet & kârlılık", icon: TrendingUp },
] satisfies { id: PreviewVariant; label: string; icon: typeof LayoutDashboard }[];

export function ProductShowcase({ contactTitle }: { contactTitle: string }) {
  const [view, setView] = useState<PreviewVariant>("dashboard");

  return (
    <Container as="section" size="narrow" id="onizleme">
      <div className={styles.tabs} role="tablist" aria-label="Ürün görünümleri">
        {views.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            className={cx(styles.tab, view === id && styles.active)}
            onClick={() => setView(id)}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </div>
      <div className={styles.stage}>
        <ProductPreview variant={view} size="showcase" />
      </div>
      <div className={styles.footer}>
        <span>
          <CircleCheck size={16} />
          Aynı veri, birbirine bağlı ekranlar.
        </span>
        <ContactTrigger title={contactTitle} className={styles.contact}>
          Demo hesabı için bize ulaşın
          <ArrowRight size={15} />
        </ContactTrigger>
      </div>
    </Container>
  );
}
