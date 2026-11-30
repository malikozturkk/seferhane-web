import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import styles from "./ProductNote.module.css";

type ProductNoteProps = {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
};

export function ProductNote({ icon: Icon, title, children }: ProductNoteProps) {
  return (
    <Container className={styles.note}>
      <Icon size={25} className={styles.icon} />
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{children}</p>
      </div>
    </Container>
  );
}
