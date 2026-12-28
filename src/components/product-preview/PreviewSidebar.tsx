import { BrandSymbol } from "@/components/brand/BrandSymbol";
import { cx } from "@/lib/format";
import { previewNav, type PreviewText } from "./previewContent";
import styles from "./PreviewSidebar.module.css";

type PreviewSidebarProps = { active: keyof PreviewText["nav"]; text: PreviewText };

export function PreviewSidebar({ active, text }: PreviewSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <BrandSymbol className={styles.symbol} />
      <div className={styles.company}>
        A
        <span>
          Alp Cengiz Lojistik<small>{text.workspace}</small>
        </span>
      </div>
      {previewNav.map(({ icon: Icon, id }) => (
        <div key={id} className={cx(styles.item, id === active && styles.active)}>
          <Icon size={10} />
          <span>{text.nav[id]}</span>
        </div>
      ))}
      <span className={styles.user}>
        MK<span>Muhammet Karaalp</span>
      </span>
    </aside>
  );
}
