import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { routes } from "@/config/site";
import { getAcademy } from "@/content/academy";
import { shots } from "@/content/academy/shots";
import { getLocale, getMessages } from "@/i18n/server";
import { fill } from "@/lib/format";
import { HeroSearch } from "./HeroSearch";
import { PanelLanguageNote } from "./PanelLanguageNote";
import styles from "./AcademyHero.module.css";

const [width, height] = shots.dashboard;

export async function AcademyHero() {
  const { hero: text } = (await getMessages()).academy;
  const { guides, categories } = getAcademy(await getLocale());

  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.label}>{text.label}</p>
          <h1 className={styles.title}>{text.title}</h1>
          <p className={styles.lead}>{text.lead}</p>
          <PanelLanguageNote />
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
          <Image src="/academy/dashboard.webp" alt="" width={width} height={height} unoptimized loading="eager" />
        </div>
      </Container>
    </section>
  );
}
