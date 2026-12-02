import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { TextLink } from "@/components/ui/TextLink";
import { routes } from "@/config/site";
import { padStep } from "@/lib/format";
import styles from "./StorySection.module.css";

const storyPhoto =
  "https://images.unsplash.com/photo-1618582948377-cd7eb0e8cb14?auto=format&fit=crop&w=1200&q=85";

const steps = [
  {
    title: "Süreler sizi takip eder.",
    text: "Sigorta, muayene, SRC ve tüm tarihli belgeler için 30/15/7 gün kala uyarı ve otomatik görev oluşur.",
  },
  {
    title: "Riskli atama baştan engellenir.",
    text: "Atama anında araç ve şoför belgeleri ile saat çakışması kontrol edilir; “yola çıkabilir mi?” ışığı yanmadan sefer başlamaz.",
  },
  {
    title: "Denetime her an hazırsınız.",
    text: "Belgeler versiyonlu tek arşivde durur; denetim günü klasör karıştırmak yerine tek aramayla evraka ulaşırsınız.",
  },
];

export function StorySection() {
  return (
    <Container as="section" className={styles.story}>
      <div className={styles.media}>
        <Image
          src={storyPhoto}
          alt="Yeşil tarlalar arasındaki yolda ilerleyen lojistik aracı"
          fill
          sizes="(max-width: 580px) 100vw, (max-width: 1100px) 50vw, 600px"
          className={styles.image}
        />
        <div className={styles.caption}>
          <span>YOLUNUZ AÇIK OLSUN.</span>
          <p>
            İşiniz yolda.
            <br />
            Kontrolü Seferhane’de.
          </p>
        </div>
        <a href="https://unsplash.com/@seffen99" target="_blank" rel="noreferrer" className={styles.credit}>
          Sven Brandsma / Unsplash
        </a>
      </div>
      <div className={styles.copy}>
        <Overline className={styles.overline}>RİSK, YOLA ÇIKMADAN YAKALANIR.</Overline>
        <h2 className={styles.title}>
          Ceza ve belge riskini
          <br />
          yolda değil, ekranda yakalayın.
        </h2>
        <p className={styles.lead}>
          Sigortası geçen araç, süresi dolan SRC, kaçan muayene… Seferhane her tarihli belgeyi sizin
          yerinize izler, dolmadan uyarır ve riskli aracı sefere çıkarmaz. Ceza da sürpriz de yolda
          değil, daha plan ekranındayken yakalanır.
        </p>
        <ol>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNumber}>{padStep(index)}</span>
              <div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <TextLink href={routes.lesson("document-compliance")} className={styles.link}>
          Belge & uyum nasıl çalışır?
          <ArrowRight size={17} />
        </TextLink>
      </div>
    </Container>
  );
}
