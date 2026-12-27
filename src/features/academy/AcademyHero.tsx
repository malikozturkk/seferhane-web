import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { routes } from "@/config/site";
import { guideCategories, guides } from "@/content/academy";
import { shots } from "@/content/academy/shots";
import { HeroSearch } from "./HeroSearch";
import styles from "./AcademyHero.module.css";

const [width, height] = shots.dashboard;

export function AcademyHero() {
  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.label}>Seferhane Akademi</p>
          <h1 className={styles.title}>Seferhane’yi adım adım öğrenin.</h1>
          <p className={styles.lead}>
            İlk girişten ay sonu raporuna kadar panelin bütün modülleri, gerçek ekran görüntüleriyle.
            Her rehber özelliğin ne işe yaradığını, nasıl kullanıldığını ve ne zaman gerektiğini anlatır.
          </p>
          <HeroSearch />
          <div className={styles.actions}>
            <ButtonLink href={routes.guide("step-by-step-setup")}>
              Kuruluma başlayın
              <ArrowRight size={16} />
            </ButtonLink>
            <Link href="#rehberler" className={styles.all}>
              {guides.length} rehber, {guideCategories.length} kategori
            </Link>
          </div>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <Image src="/academy/dashboard.webp" alt="" width={width} height={height} unoptimized loading="eager" />
        </div>
      </Container>
    </section>
  );
}
