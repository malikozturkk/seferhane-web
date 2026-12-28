import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { Overline } from "@/components/ui/Overline";
import { routes } from "@/config/site";
import { shots } from "@/content/academy/shots";
import { Link } from "@/i18n/Link";
import { getMessages } from "@/i18n/server";
import styles from "./AcademyTeaser.module.css";

const [width, height] = shots["planning-week"];

export async function AcademyTeaser() {
  const { academy: text } = (await getMessages()).home;

  return (
    <section className={styles.teaser}>
      <Container className={styles.inner}>
        <div>
          <Overline>{text.overline}</Overline>
          <h2 className={styles.title}>
            <FormattedText>{text.title}</FormattedText>
          </h2>
          <p className={styles.text}>
            <FormattedText>{text.text}</FormattedText>
          </p>
          <ButtonLink href={routes.academy} variant="outline">
            {text.action}
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
        <Link href={routes.guide("step-by-step-setup")} className={styles.card}>
          <span className={styles.art}>
            <Image src="/academy/planning-week.webp" alt="" width={width} height={height} unoptimized />
          </span>
          <div className={styles.cardBody}>
            <span className={styles.cardLabel}>{text.cardLabel}</span>
            <h3 className={styles.cardTitle}>
              <FormattedText>{text.cardTitle}</FormattedText>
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
