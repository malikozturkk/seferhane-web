import { cx } from "@/lib/format";
import { BrandSymbol } from "./BrandSymbol";
import styles from "./Brand.module.css";

type BrandProps = {
  inverse?: boolean;
  className?: string;
  symbolClassName?: string;
};

export function Brand({ inverse = false, className, symbolClassName }: BrandProps) {
  return (
    <span
      className={cx(styles.wordmark, inverse && styles.inverse, className)}
      aria-label="Seferhane"
    >
      <BrandSymbol className={symbolClassName} />
      <span>seferhane</span>
    </span>
  );
}
