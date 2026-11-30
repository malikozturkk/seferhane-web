import { cx } from "@/lib/format";
import { Pulse } from "@/components/ui/Pulse";
import { PreviewChart } from "./PreviewChart";
import { PreviewChrome } from "./PreviewChrome";
import { PreviewDocuments } from "./PreviewDocuments";
import { PreviewMetrics } from "./PreviewMetrics";
import { PreviewSidebar } from "./PreviewSidebar";
import { PreviewTrips } from "./PreviewTrips";
import { previewVariants, type PreviewVariant } from "./previewContent";
import styles from "./ProductPreview.module.css";

export type PreviewSize = "hero" | "showcase";

type ProductPreviewProps = {
  variant?: PreviewVariant;
  /** "showcase" masaüstünde daha büyük bir ölçek kullanır. */
  size?: PreviewSize;
  className?: string;
};

/** Seferhane panelinin dekoratif, etkileşimsiz önizlemesi. */
export function ProductPreview({ variant = "dashboard", size = "hero", className }: ProductPreviewProps) {
  const content = previewVariants[variant];

  return (
    <div className={cx(styles.preview, className)} data-size={size} aria-hidden="true">
      <PreviewChrome />
      <div className={styles.body}>
        <PreviewSidebar activeIndex={content.navIndex} />
        <section className={styles.main}>
          <div className={styles.heading}>
            <span>OPERASYON MERKEZİNİZ</span>
            <span className={styles.date}>
              <Pulse />3 Kasım 2026
            </span>
          </div>
          <h3 className={styles.title}>{content.title}</h3>
          <p className={styles.subtitle}>{content.subtitle}</p>
          <PreviewMetrics metrics={content.metrics} />
          {variant === "documents" ? <PreviewDocuments /> : <PreviewChart id={variant} />}
          <PreviewTrips />
        </section>
      </div>
    </div>
  );
}
