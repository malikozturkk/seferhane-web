import { ArrowRight, CircleCheck, FileCheck2, FileText, Truck } from "lucide-react";
import styles from "./FeatureIllustrations.module.css";

const planningRows = [
  { plate: "34 ABC 123", from: "İstanbul", to: "Ankara", status: "Yolda" },
  { plate: "16 SR 902", from: "Bursa", to: "Gaziantep", status: "Planlandı" },
];

export function PlanningIllustration() {
  return (
    <div className={styles.planning}>
      {planningRows.map((row, index) => (
        <div key={row.plate} className={index > 0 ? styles.secondary : undefined}>
          <span className={styles.plate}>
            <Truck size={17} />
            {row.plate}
          </span>
          <div className={styles.trip}>
            {row.from}
            <ArrowRight size={13} />
            {row.to}
            <i>{row.status}</i>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DocumentsIllustration() {
  return (
    <div className={styles.documents}>
      <div className={styles.document}>
        <FileText size={20} className={styles.documentIcon} />
        <span className={styles.documentName}>
          Trafik sigortası<small>34 ABC 123 · Süre takibi</small>
        </span>
        <span className={styles.status}>5 gün kaldı</span>
      </div>
      <div className={styles.document}>
        <FileCheck2 size={20} className={styles.documentIcon} />
        <span className={styles.documentName}>
          Teslimat kanıtı<small>SFR-2026-0842 · POD</small>
        </span>
        <CircleCheck size={17} />
      </div>
    </div>
  );
}

const profitBars = [32, 48, 39, 62, 53, 78, 67, 91];

export function ProfitIllustration() {
  return (
    <div className={styles.profit}>
      <span className={styles.profitLabel}>SEFER BRÜT KÂRI</span>
      <strong className={styles.profitValue}>
        ₺6.300<small>+%25,7 marj</small>
      </strong>
      <div className={styles.bars}>
        {profitBars.map((height, index) => (
          <i key={index} style={{ height }} />
        ))}
      </div>
    </div>
  );
}
