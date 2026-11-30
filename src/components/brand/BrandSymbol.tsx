import { cx } from "@/lib/format";
import styles from "./Brand.module.css";

type BrandSymbolProps = {
  className?: string;
};

/** İki katlanmış rota şeridi bir S oluşturur: çıkış, bağlı operasyon, varış. */
export function BrandSymbol({ className }: BrandSymbolProps) {
  return (
    <svg
      className={cx(styles.symbol, className)}
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M12 5H37L29 13H16L10 19H2L12 5Z" fill="currentColor" />
      <path d="M10 19H22L30 27H18L10 19Z" fill="currentColor" opacity=".55" />
      <path d="M28 35H3L11 27H24L30 21H38L28 35Z" fill="currentColor" />
    </svg>
  );
}
