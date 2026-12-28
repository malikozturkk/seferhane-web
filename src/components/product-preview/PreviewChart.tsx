import { ChevronDown } from "lucide-react";
import type { PreviewText } from "./previewContent";
import styles from "./PreviewChart.module.css";

type PreviewChartProps = { id: string; text: PreviewText["chart"] };

export function PreviewChart({ id, text }: PreviewChartProps) {
  const gradientId = `preview-chart-${id}`;
  return (
    <div className={styles.chart}>
      <div className={styles.header}>
        <strong>{text.title}</strong>
        <span>
          {text.period}
          <ChevronDown size={8} />
        </span>
      </div>
      <svg className={styles.graph} viewBox="0 0 390 112" role="img" aria-label={text.alt}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#4e9c7c" stopOpacity=".18" />
            <stop offset="1" stopColor="#4e9c7c" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 55, 85].map((y) => (
          <line key={y} x1="12" x2="380" y1={y} y2={y} stroke="#eaf0e9" strokeDasharray="3 3" />
        ))}
        <path d="M15 89 65 72 115 77 165 43 215 53 265 23 315 31 375 12V104H15Z" fill={`url(#${gradientId})`} />
        <path
          d="M15 98 65 85 115 89 165 72 215 79 265 56 315 66 375 47"
          stroke="#bcccbf"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="4 4"
        />
        <path d="M15 89 65 72 115 77 165 43 215 53 265 23 315 31 375 12" stroke="#419272" strokeWidth="2" fill="none" />
      </svg>
      <div className={styles.days}>
        {text.days.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
    </div>
  );
}
