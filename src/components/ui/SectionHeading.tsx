import type { ReactNode } from "react";
import { cx } from "@/lib/format";
import { Overline } from "./Overline";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  overline: ReactNode;
  title: ReactNode;
  description: ReactNode;
  /** Daha küçük başlık ölçüsü (ör. fiyatlandırma eklentileri). */
  compact?: boolean;
};

export function SectionHeading({ overline, title, description, compact = false }: SectionHeadingProps) {
  return (
    <div className={cx(styles.heading, compact && styles.compact)}>
      <div>
        <Overline>{overline}</Overline>
        <h2 className={styles.title}>{title}</h2>
      </div>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
