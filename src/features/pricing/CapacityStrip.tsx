import type { ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import styles from "./CapacityStrip.module.css";

type CapacityStripProps = {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  actionLabel: string;
  contactTitle: string;
};

export function CapacityStrip({ icon: Icon, title, children, actionLabel, contactTitle }: CapacityStripProps) {
  return (
    <div className={styles.strip}>
      <Icon size={18} className={styles.icon} />
      <span className={styles.text}>
        <strong>{title}</strong> {children}
      </span>
      <ContactTrigger title={contactTitle} className={styles.action}>
        {actionLabel}
        <ArrowRight size={14} />
      </ContactTrigger>
    </div>
  );
}
