import { BrandSymbol } from "@/components/brand/BrandSymbol";
import { cx } from "@/lib/format";
import { previewNav } from "./previewContent";
import styles from "./PreviewSidebar.module.css";

export function PreviewSidebar({ activeIndex }: { activeIndex: number }) {
  return (
    <aside className={styles.sidebar}>
      <BrandSymbol className={styles.symbol} />
      <div className={styles.company}>
        A
        <span>
          Alp Cengiz Lojistik<small>Çalışma alanı</small>
        </span>
      </div>
      {previewNav.map(({ icon: Icon, label }, index) => (
        <div key={label} className={cx(styles.item, index === activeIndex && styles.active)}>
          <Icon size={10} />
          <span>{label}</span>
        </div>
      ))}
      <span className={styles.user}>
        MK<span>Muhammet Karaalp</span>
      </span>
    </aside>
  );
}
