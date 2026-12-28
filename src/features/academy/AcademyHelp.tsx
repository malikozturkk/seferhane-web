import { ArrowRight, LifeBuoy } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { Container } from "@/components/ui/Container";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { getMessages } from "@/i18n/server";
import styles from "./AcademyHelp.module.css";

export async function AcademyHelp() {
  const { help: text } = (await getMessages()).academy;

  return (
    <Container className={styles.help}>
      <span className={styles.icon}>
        <LifeBuoy size={24} aria-hidden="true" />
      </span>
      <div className={styles.copy}>
        <h2>{text.title}</h2>
        <p>{text.text}</p>
      </div>
      <ContactTrigger title={text.contactTitle} className={buttonClassName({ variant: "outline" })}>
        {text.action}
        <ArrowRight size={16} />
      </ContactTrigger>
    </Container>
  );
}
