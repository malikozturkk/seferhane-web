import { LayoutDashboard, ShieldCheck } from "lucide-react";
import styles from "./PreviewChrome.module.css";

export function PreviewChrome() {
  return (
    <div className={styles.chrome}>
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
      <div className={styles.address}>
        <ShieldCheck size={9} />
        demo.seferhane.com
      </div>
      <LayoutDashboard size={11} />
    </div>
  );
}
