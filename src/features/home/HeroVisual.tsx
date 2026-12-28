import { CheckCheck, FileCheck2, Route } from "lucide-react";
import { ProductPreview } from "@/components/product-preview/ProductPreview";
import { Pulse } from "@/components/ui/Pulse";
import { getMessages } from "@/i18n/server";
import styles from "./HeroVisual.module.css";

export async function HeroVisual() {
  const { home, preview } = await getMessages();
  const text = home.hero;

  return (
    <div className={styles.visual}>
      <div className={styles.grid} aria-hidden="true" />
      <span className={styles.orbit} aria-hidden="true" />
      <span className={`${styles.orbit} ${styles.orbitOuter}`} aria-hidden="true" />
      <div className={styles.label}>
        <Pulse />
        {text.visualLabel}
      </div>
      <ProductPreview text={preview} className={styles.preview} />
      <div className={styles.pod}>
        <span className={styles.podIcon}>
          <FileCheck2 size={22} />
        </span>
        <div className={styles.podText}>
          <strong>{text.delivered}</strong>
          <p>{text.deliveredText}</p>
        </div>
        <CheckCheck size={17} className={styles.podCheck} />
      </div>
      <div className={styles.stamp}>
        <Route size={16} />
        {text.stamp}
      </div>
    </div>
  );
}
