import { CheckCheck, FileCheck2, Route } from "lucide-react";
import { ProductPreview } from "@/components/product-preview/ProductPreview";
import { Pulse } from "@/components/ui/Pulse";
import styles from "./HeroVisual.module.css";

export function HeroVisual() {
  return (
    <div className={styles.visual}>
      <div className={styles.grid} aria-hidden="true" />
      <span className={styles.orbit} aria-hidden="true" />
      <span className={`${styles.orbit} ${styles.orbitOuter}`} aria-hidden="true" />
      <div className={styles.label}>
        <Pulse />
        OPERASYONUNUZ, YOLUNDA.
      </div>
      <ProductPreview className={styles.preview} />
      <div className={styles.pod}>
        <span className={styles.podIcon}>
          <FileCheck2 size={22} />
        </span>
        <div className={styles.podText}>
          <strong>Teslimat tamamlandı.</strong>
          <p>POD, operasyon dosyasına eklendi.</p>
        </div>
        <CheckCheck size={17} className={styles.podCheck} />
      </div>
      <div className={styles.stamp}>
        <Route size={16} />
        Planla. Taşı. Tamamla.
      </div>
    </div>
  );
}
