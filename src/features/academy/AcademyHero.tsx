import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, Clock3, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { routes } from "@/config/site";
import { firstLesson, lessons } from "@/content/lessons";
import { AcademyProgress } from "./AcademyProgress";
import styles from "./AcademyHero.module.css";

const stats = [
  { icon: BookOpen, label: `${lessons.length} uygulamalı rehber` },
  { icon: Clock3, label: "5–9 dakikalık dersler" },
  { icon: Check, label: "Herkese açık" },
];

export function AcademyHero() {
  return (
    <Container as="section" className={styles.hero}>
      <div>
        <Overline>
          <GraduationCap size={17} />
          SEFERHANE AKADEMİ
        </Overline>
        <h1 className={styles.title}>
          İşin yolunu
          <br />
          <em>birlikte öğrenelim.</em>
        </h1>
        <p className={styles.lead}>
          Ekibiniz için kısa, anlaşılır ve uygulamalı rehberler.
          <br />
          Sıfırdan kurulumdan günlük operasyona, her adımda yanınızdayız.
        </p>
        <div className={styles.stats}>
          {stats.map(({ icon: Icon, label }) => (
            <span key={label}>
              <Icon size={14} />
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.card}>
        <span className={styles.badge}>
          <GraduationCap size={28} />
        </span>
        <Overline className={styles.cardOverline}>KÜÇÜK ADIMLAR. BÜYÜK FARKLAR.</Overline>
        <h3 className={styles.cardTitle}>
          Bugün yeni bir
          <br />
          şey öğrenin.
        </h3>
        <p className={styles.cardText}>
          <AcademyProgress />
        </p>
        <Link href={routes.lesson(firstLesson.slug)} className={styles.cardLink}>
          Buradan başlayın
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </Container>
  );
}
