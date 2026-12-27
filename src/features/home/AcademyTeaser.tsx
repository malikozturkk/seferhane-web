import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { routes } from "@/config/site";
import { shots } from "@/content/academy/shots";
import styles from "./AcademyTeaser.module.css";

const [width, height] = shots["planning-week"];

export function AcademyTeaser() {
  return (
    <section className={styles.teaser}>
      <Container className={styles.inner}>
        <div>
          <Overline>SEFERHANE AKADEMİ</Overline>
          <h2 className={styles.title}>
            İlk seferden itibaren
            <br />
            kendinizden emin olun.
          </h2>
          <p className={styles.text}>
            Panelin bütün modülleri, gerçek ekran görüntüleriyle.
            <br />
            Kurulum, sefer, belge, filo, müşteri ve finans.
          </p>
          <ButtonLink href={routes.academy} variant="outline">
            Akademi’yi keşfedin
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
        <Link href={routes.guide("step-by-step-setup")} className={styles.card}>
          <span className={styles.art}>
            <Image src="/academy/planning-week.webp" alt="" width={width} height={height} unoptimized />
          </span>
          <div className={styles.cardBody}>
            <span className={styles.cardLabel}>KURULUM REHBERİ</span>
            <h3 className={styles.cardTitle}>
              Sıfırdan ilk sefere,
              <br />
              adım adım.
            </h3>
            <span className={styles.arrow}>
              <ArrowUpRight size={19} />
            </span>
          </div>
        </Link>
      </Container>
    </section>
  );
}
