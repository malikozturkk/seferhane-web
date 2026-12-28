import { FileText } from "lucide-react";
import { cx } from "@/lib/format";
import { previewDocuments, type PreviewText } from "./previewContent";
import styles from "./PreviewDocuments.module.css";

export function PreviewDocuments({ text }: { text: PreviewText["documents"] }) {
  return (
    <div className={styles.documents}>
      {previewDocuments.map(({ id, owner, tone }) => (
        <div key={id} className={styles.row}>
          <FileText size={15} className={styles.icon} />
          <span className={styles.name}>
            {text[id].name}
            <small>{owner}</small>
          </span>
          <b className={cx(styles.status, styles[tone])}>{text[id].status}</b>
        </div>
      ))}
    </div>
  );
}
