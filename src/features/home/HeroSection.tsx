import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ButtonLink } from "@/components/ui/Button";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { Overline } from "@/components/ui/Overline";
import { routes } from "@/config/site";
import { getMessages } from "@/i18n/server";
import { HeroVisual } from "./HeroVisual";
import styles from "./HeroSection.module.css";

export async function HeroSection() {
  const { hero: text } = (await getMessages()).home;

  return (
    <Container as="section" className={styles.hero}>
      <div className={styles.copy}>
        <Overline dot className={styles.overline}>
          {text.overline}
        </Overline>
        <h1 className={styles.title}>
          <FormattedText>{text.title}</FormattedText>
        </h1>
        <p className={styles.lead}>{text.lead}</p>
        <div className={styles.buttons}>
          <ContactTrigger
            title={text.contactTitle}
            className={buttonClassName({ className: styles.button })}
          >
            {text.action}
            <ArrowUpRight size={17} />
          </ContactTrigger>
          <ButtonLink href={routes.product} variant="quiet" className={`${styles.button} ${styles.quiet}`}>
            {text.secondary}
            <ArrowRight size={14} />
          </ButtonLink>
        </div>
        <div className={styles.assurance}>
          {text.assurances.map((item) => (
            <span key={item}>
              <Check size={12} />
              {item}
            </span>
          ))}
        </div>
      </div>
      <HeroVisual />
    </Container>
  );
}
