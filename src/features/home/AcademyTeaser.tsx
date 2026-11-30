import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LessonArt } from "@/components/lesson-art/LessonArt";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { routes } from "@/config/site";
import { firstLesson } from "@/content/lessons";
import styles from "./AcademyTeaser.module.css";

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
            Kurulumdan günlük operasyona, adım adım rehberler.
            <br />
            Araç tanımlama, kullanıcı ekleme, sefer, belge ve finans.
          </p>
          <ButtonLink href={routes.academy} variant="outline">
            Akademi’yi keşfedin
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
        <Link href={routes.lesson(firstLesson.slug)} className={styles.card}>
          <LessonArt kind="settings" context="teaser" className={styles.art} />
          <div className={styles.cardBody}>
            <span className={styles.cardLabel}>KURULUM REHBERİ · 7 DK</span>
            <h3 className={styles.cardTitle}>
              Şirketinizi
              <br />
              Seferhane’ye taşıyın.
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
