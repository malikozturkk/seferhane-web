import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { cx } from "@/lib/format";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  overline: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  /** Fiyatlandırma sayfasının biraz daha kompakt başlığı. */
  compact?: boolean;
};

export function PageHero({ overline, title, description, children, compact = false }: PageHeroProps) {
  return (
    <Container as="section" className={cx(styles.hero, compact && styles.compact)}>
      <Overline dot className={styles.overline}>
        {overline}
      </Overline>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      {children}
    </Container>
  );
}
