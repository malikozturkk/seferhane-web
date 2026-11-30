import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ButtonLink } from "@/components/ui/Button";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { routes } from "@/config/site";
import { HeroVisual } from "./HeroVisual";
import styles from "./HeroSection.module.css";

const assurances = ["1–2 haftada canlıya geçiş", "Tek, bağlı operasyon", "Türkçe arayüz"];

export function HeroSection() {
  return (
    <Container as="section" className={styles.hero}>
      <div className={styles.copy}>
        <Overline dot className={styles.overline}>
          LOJİSTİĞİN YENİ ÇALIŞMA ŞEKLİ
        </Overline>
        <h1 className={styles.title}>
          Bütün yollarınız
          <br />
          tek bir merkezde
          <br />
          <em>birleşsin.</em>
        </h1>
        <p className={styles.lead}>
          Sefer planından teslimat kanıtına, belge uyumundan kârlılığa. Lojistik operasyonunuzun
          tamamını Seferhane ile bir arada yönetin.
        </p>
        <div className={styles.buttons}>
          <ContactTrigger
            title="Operasyonunuzu birlikte konuşalım"
            className={buttonClassName({ className: styles.button })}
          >
            Operasyonunuzu ileri taşıyın
            <ArrowUpRight size={17} />
          </ContactTrigger>
          <ButtonLink href={routes.product} variant="quiet" className={`${styles.button} ${styles.quiet}`}>
            Ürünü keşfedin
            <ArrowRight size={14} />
          </ButtonLink>
        </div>
        <div className={styles.assurance}>
          {assurances.map((item) => (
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
