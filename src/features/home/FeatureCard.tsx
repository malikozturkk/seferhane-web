import type { ReactNode } from "react";
import { Link } from "@/i18n/Link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Overline } from "@/components/ui/Overline";
import { cx } from "@/lib/format";
import styles from "./FeatureCard.module.css";

export type FeatureTone = "planning" | "documents" | "profit";

type FeatureCardProps = {
  href: string;
  tone: FeatureTone;
  icon: LucideIcon;
  label: string;
  title: string;
  text: string;
  illustration: ReactNode;
};

const toneClass: Record<FeatureTone, string | undefined> = {
  planning: undefined,
  documents: styles.documents,
  profit: styles.profit,
};

export function FeatureCard({ href, tone, icon: Icon, label, title, text, illustration }: FeatureCardProps) {
  return (
    <Link href={href} className={cx(styles.card, toneClass[tone])}>
      <div className={styles.top}>
        <span className={styles.icon}>
          <Icon size={22} />
        </span>
        <ArrowUpRight size={18} />
      </div>
      <Overline className={styles.overline}>{label}</Overline>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
      <div className={styles.illustration}>{illustration}</div>
    </Link>
  );
}
