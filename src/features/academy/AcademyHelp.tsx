import { ArrowRight, BookOpen } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { Container } from "@/components/ui/Container";
import { textLinkClassName } from "@/components/ui/TextLink";
import styles from "./AcademyHelp.module.css";

export function AcademyHelp() {
  return (
    <Container className={styles.help}>
      <span className={styles.icon}>
        <BookOpen size={25} />
      </span>
      <div className={styles.copy}>
        <h3>Okuyun, sonra demo hesabınızda uygulayın.</h3>
        <p>
          Bize ulaşın; ekibimiz şirketinize özel bir demo hesabı hazırlasın. Rehberleri kendi
          verinizle, güvenle deneyin.
        </p>
      </div>
      <ContactTrigger
        title="Demo hesabınızı birlikte planlayalım"
        className={textLinkClassName(styles.link)}
      >
        Demo hesabı isteyin
        <ArrowRight size={16} />
      </ContactTrigger>
    </Container>
  );
}
