import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ButtonLink } from "@/components/ui/Button";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { Overline } from "@/components/ui/Overline";
import styles from "./CallToAction.module.css";

type CallToActionProps = {
  contactTitle: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export function CallToAction({ contactTitle, secondaryHref, secondaryLabel }: CallToActionProps) {
  return (
    <section className={styles.cta}>
      <div className={styles.routes} aria-hidden="true" />
      <Overline className={styles.overline}>BİR SONRAKİ SEFERİNİZ DAHA İYİ OLSUN.</Overline>
      <h2 className={styles.title}>
        Yolunuzu büyütün.
        <br />
        Karmaşayı değil.
      </h2>
      <p className={styles.text}>
        Şirketinizin bugünkü ihtiyacına uygun başlayın.
        <br />
        Operasyonunuzla birlikte büyüyün.
      </p>
      <div className={styles.actions}>
        <ContactTrigger
          title={contactTitle}
          className={buttonClassName({ variant: "lime", className: styles.button })}
        >
          Seferhane ile tanışın
          <ArrowUpRight size={17} />
        </ContactTrigger>
        <ButtonLink href={secondaryHref} variant="darkOutline" className={styles.button}>
          {secondaryLabel}
          <ArrowRight size={16} />
        </ButtonLink>
      </div>
      <span className={styles.footnote}>
        <Check size={12} />
        Şoförler için kullanıcı lisansı gerekmez; müşteri portalı her pakette ücretsiz.
      </span>
    </section>
  );
}
