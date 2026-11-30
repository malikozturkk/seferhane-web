import type { ReactNode } from "react";
import { cx } from "@/lib/format";
import styles from "./Overline.module.css";

type OverlineProps = {
  children: ReactNode;
  /** Metnin önüne vurgulu nokta ekler. */
  dot?: boolean;
  className?: string;
};

export function Overline({ children, dot = false, className }: OverlineProps) {
  return (
    <div className={cx(styles.overline, className)}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </div>
  );
}
