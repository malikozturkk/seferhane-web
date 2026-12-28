import { ArrowRight, CircleCheck, FileCheck2, FileText, Truck } from "lucide-react";
import type { Messages } from "@/i18n/messages";
import styles from "./FeatureIllustrations.module.css";

type PreviewText = Messages["preview"];
type FeatureTexts = Messages["home"]["features"];

const planningRows = [
  { plate: "34 ABC 123", from: "istanbul", to: "ankara", status: "onRoad" },
  { plate: "16 SR 902", from: "bursa", to: "gaziantep", status: "planned" },
] as const;

export function PlanningIllustration({ preview }: { preview: PreviewText }) {
  return (
    <div className={styles.planning}>
      {planningRows.map((row, index) => (
        <div key={row.plate} className={index > 0 ? styles.secondary : undefined}>
          <span className={styles.plate}>
            <Truck size={17} />
            {row.plate}
          </span>
          <div className={styles.trip}>
            {preview.cities[row.from]}
            <ArrowRight size={13} />
            {preview.cities[row.to]}
            <i>{preview.trips.statuses[row.status]}</i>
          </div>
        </div>
      ))}
    </div>
  );
}

type DocumentsIllustrationProps = { text: FeatureTexts["documents"]; preview: PreviewText };

export function DocumentsIllustration({ text, preview }: DocumentsIllustrationProps) {
  const { insurance } = preview.documents;
  return (
    <div className={styles.documents}>
      <div className={styles.document}>
        <FileText size={20} className={styles.documentIcon} />
        <span className={styles.documentName}>
          {insurance.name}
          <small>{text.insuranceNote}</small>
        </span>
        <span className={styles.status}>{insurance.status}</span>
      </div>
      <div className={styles.document}>
        <FileCheck2 size={20} className={styles.documentIcon} />
        <span className={styles.documentName}>
          {text.proof}
          <small>SFR-2026-0842 · POD</small>
        </span>
        <CircleCheck size={17} />
      </div>
    </div>
  );
}

const profitBars = [32, 48, 39, 62, 53, 78, 67, 91];

export function ProfitIllustration({ text }: { text: FeatureTexts["profit"] }) {
  return (
    <div className={styles.profit}>
      <span className={styles.profitLabel}>{text.amountLabel}</span>
      <strong className={styles.profitValue}>
        {text.amount}
        <small>{text.margin}</small>
      </strong>
      <div className={styles.bars}>
        {profitBars.map((height, index) => (
          <i key={index} style={{ height }} />
        ))}
      </div>
    </div>
  );
}
