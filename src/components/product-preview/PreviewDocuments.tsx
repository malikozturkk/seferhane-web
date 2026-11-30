import { FileText } from "lucide-react";
import { cx } from "@/lib/format";
import { previewDocuments } from "./previewContent";
import styles from "./PreviewDocuments.module.css";

export function PreviewDocuments() {
  return (
    <div className={styles.documents}>
      {previewDocuments.map((document) => (
        <div key={document.name} className={styles.row}>
          <FileText size={15} className={styles.icon} />
          <span className={styles.name}>
            {document.name}
            <small>{document.owner}</small>
          </span>
          <b className={cx(styles.status, styles[document.tone])}>{document.status}</b>
        </div>
      ))}
    </div>
  );
}
