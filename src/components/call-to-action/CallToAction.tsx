import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ButtonLink } from "@/components/ui/Button";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { FormattedText } from "@/components/ui/FormattedText";
import { Overline } from "@/components/ui/Overline";
import { getMessages } from "@/i18n/server";
import styles from "./CallToAction.module.css";

type CallToActionProps = {
  contactTitle: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export async function CallToAction({ contactTitle, secondaryHref, secondaryLabel }: CallToActionProps) {
  const { callToAction: text } = await getMessages();

  return (
    <section className={styles.cta}>
      <div className={styles.routes} aria-hidden="true" />
      <Overline className={styles.overline}>{text.overline}</Overline>
      <h2 className={styles.title}>
        <FormattedText>{text.title}</FormattedText>
      </h2>
      <p className={styles.text}>
        <FormattedText>{text.text}</FormattedText>
      </p>
      <div className={styles.actions}>
        <ContactTrigger
          title={contactTitle}
          className={buttonClassName({ variant: "lime", className: styles.button })}
        >
          {text.action}
          <ArrowUpRight size={17} />
        </ContactTrigger>
        <ButtonLink href={secondaryHref} variant="darkOutline" className={styles.button}>
          {secondaryLabel}
          <ArrowRight size={16} />
        </ButtonLink>
      </div>
      <span className={styles.footnote}>
        <Check size={12} />
        {text.footnote}
      </span>
    </section>
  );
}
