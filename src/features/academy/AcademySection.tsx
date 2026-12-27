import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cx } from "@/lib/format";
import styles from "./AcademySection.module.css";

type AcademySectionProps = {
  id?: string;
  title: string;
  description: string;
  /** Açık yeşil zemin. */
  tinted?: boolean;
  children: ReactNode;
};

export function AcademySection({ id, title, description, tinted = false, children }: AcademySectionProps) {
  return (
    <section id={id} className={cx(styles.section, tinted && styles.tinted)}>
      <Container>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        {children}
      </Container>
    </section>
  );
}
