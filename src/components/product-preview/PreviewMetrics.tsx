import type { PreviewText, PreviewVariant } from "./previewContent";
import styles from "./PreviewMetrics.module.css";

type PreviewMetricsProps = { metrics: PreviewText["variants"][PreviewVariant]["metrics"] };

export function PreviewMetrics({ metrics }: PreviewMetricsProps) {
  return (
    <div className={styles.metrics}>
      {metrics.map((metric) => (
        <div key={metric.label} className={styles.metric}>
          <span className={styles.label}>{metric.label}</span>
          <strong className={styles.value}>{metric.value}</strong>
          <small className={styles.note}>{metric.note}</small>
        </div>
      ))}
    </div>
  );
}
