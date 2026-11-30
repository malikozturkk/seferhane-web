import type { PreviewMetric } from "./previewContent";
import styles from "./PreviewMetrics.module.css";

export function PreviewMetrics({ metrics }: { metrics: PreviewMetric[] }) {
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
