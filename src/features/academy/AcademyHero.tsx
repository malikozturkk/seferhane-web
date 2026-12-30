import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { routes } from "@/config/site";
import { getAcademy } from "@/content/academy";
import { getShot } from "@/content/academy/getShot";
import { getLocale, getMessages } from "@/i18n/server";
import { fill } from "@/lib/format";
import { HeroSearch } from "./HeroSearch";
import styles from "./AcademyHero.module.css";

export async function AcademyHero() {
  const { hero: text } = (await getMessages()).academy;
  const locale = await getLocale();
  const { guides, categories } = getAcademy(locale);

  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.label}>{text.label}</p>
          <h1 className={styles.title}>{text.title}</h1>
          <p className={styles.lead}>{text.lead}</p>
          <HeroSearch />
          <div className={styles.actions}>
            <ButtonLink href={routes.guide("step-by-step-setup")}>
              {text.start}
              <ArrowRight size={16} />
            </ButtonLink>
            <a href="#rehberler" className={styles.all}>
              {fill(text.count, { guides: guides.length, categories: categories.length })}
            </a>
          </div>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <Image {...getShot(locale, "dashboard")} alt="" unoptimized loading="eager" />
        </div>
      </Container>
    </section>
  );
}
