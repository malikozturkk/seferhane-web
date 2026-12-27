import { ArrowRight, LifeBuoy } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { Container } from "@/components/ui/Container";
import { buttonClassName } from "@/components/ui/buttonStyles";
import styles from "./AcademyHelp.module.css";

export function AcademyHelp() {
  return (
    <Container className={styles.help}>
      <span className={styles.icon}>
        <LifeBuoy size={24} aria-hidden="true" />
      </span>
      <div className={styles.copy}>
        <h2>Aradığınızı bulamadınız mı?</h2>
        <p>Nerede takıldığınızı yazın; ekibimiz kurulumu ve ilk seferi sizinle birlikte tamamlasın.</p>
      </div>
      <ContactTrigger title="Size nasıl yardımcı olalım?" className={buttonClassName({ variant: "outline" })}>
        Bize yazın
        <ArrowRight size={16} />
      </ContactTrigger>
    </Container>
  );
}
