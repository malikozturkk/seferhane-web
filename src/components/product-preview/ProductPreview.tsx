import { cx } from "@/lib/format";
import { Pulse } from "@/components/ui/Pulse";
import { PreviewChart } from "./PreviewChart";
import { PreviewChrome } from "./PreviewChrome";
import { PreviewDocuments } from "./PreviewDocuments";
import { PreviewMetrics } from "./PreviewMetrics";
import { PreviewSidebar } from "./PreviewSidebar";
import { PreviewTrips } from "./PreviewTrips";
import { activeNav, type PreviewText, type PreviewVariant } from "./previewContent";
import styles from "./ProductPreview.module.css";

export type PreviewSize = "hero" | "showcase";

type ProductPreviewProps = {
  text: PreviewText;
  variant?: PreviewVariant;
  /** "showcase" masaüstünde daha büyük bir ölçek kullanır. */
  size?: PreviewSize;
  className?: string;
};

/** Seferhane panelinin dekoratif, etkileşimsiz önizlemesi. */
export function ProductPreview({ text, variant = "dashboard", size = "hero", className }: ProductPreviewProps) {
  const content = text.variants[variant];

  return (
    <div className={cx(styles.preview, className)} data-size={size} aria-hidden="true">
      <PreviewChrome />
      <div className={styles.body}>
        <PreviewSidebar active={activeNav[variant]} text={text} />
        <section className={styles.main}>
          <div className={styles.heading}>
            <span>{text.heading}</span>
            <span className={styles.date}>
              <Pulse />
              {text.date}
            </span>
          </div>
          <h3 className={styles.title}>{content.title}</h3>
          <p className={styles.subtitle}>{content.subtitle}</p>
          <PreviewMetrics metrics={content.metrics} />
          {variant === "documents" ? <PreviewDocuments text={text.documents} /> : <PreviewChart id={variant} text={text.chart} />}
          <PreviewTrips text={text.trips} cities={text.cities} />
        </section>
      </div>
    </div>
  );
}
