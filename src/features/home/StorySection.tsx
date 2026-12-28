import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { Overline } from "@/components/ui/Overline";
import { TextLink } from "@/components/ui/TextLink";
import { routes } from "@/config/site";
import { getMessages } from "@/i18n/server";
import { padStep } from "@/lib/format";
import styles from "./StorySection.module.css";

const storyPhoto =
  "https://images.unsplash.com/photo-1618582948377-cd7eb0e8cb14?auto=format&fit=crop&w=1200&q=85";

export async function StorySection() {
  const { story: text } = (await getMessages()).home;

  return (
    <Container as="section" className={styles.story}>
      <div className={styles.media}>
        <Image
          src={storyPhoto}
          alt={text.photoAlt}
          fill
          sizes="(max-width: 580px) 100vw, (max-width: 1100px) 50vw, 600px"
          className={styles.image}
        />
        <div className={styles.caption}>
          <span>{text.photoLabel}</span>
          <p>
            <FormattedText>{text.photoText}</FormattedText>
          </p>
        </div>
        <a href="https://unsplash.com/@seffen99" target="_blank" rel="noreferrer" className={styles.credit}>
          Sven Brandsma / Unsplash
        </a>
      </div>
      <div className={styles.copy}>
        <Overline className={styles.overline}>{text.overline}</Overline>
        <h2 className={styles.title}>
          <FormattedText>{text.title}</FormattedText>
        </h2>
        <p className={styles.lead}>{text.lead}</p>
        <ol>
          {text.steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNumber}>{padStep(index)}</span>
              <div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <TextLink href={routes.guide("document-compliance")} className={styles.link}>
          {text.link}
          <ArrowRight size={17} />
        </TextLink>
      </div>
    </Container>
  );
}
