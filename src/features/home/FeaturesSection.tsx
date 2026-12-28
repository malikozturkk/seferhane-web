import { Route, ShieldCheck, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/config/site";
import { getMessages } from "@/i18n/server";
import { FeatureCard } from "./FeatureCard";
import { DocumentsIllustration, PlanningIllustration, ProfitIllustration } from "./FeatureIllustrations";
import styles from "./FeaturesSection.module.css";

export async function FeaturesSection() {
  const { home, preview } = await getMessages();
  const { planning, documents, profit, ...text } = home.features;

  return (
    <Container as="section" section>
      <SectionHeading
        overline={text.overline}
        title={<FormattedText>{text.title}</FormattedText>}
        description={text.description}
      />
      <div className={styles.grid}>
        <FeatureCard
          href={routes.product}
          tone="planning"
          icon={Route}
          label={planning.label}
          title={planning.title}
          text={planning.text}
          illustration={<PlanningIllustration preview={preview} />}
        />
        <FeatureCard
          href={routes.product}
          tone="documents"
          icon={ShieldCheck}
          label={documents.label}
          title={documents.title}
          text={documents.text}
          illustration={<DocumentsIllustration text={documents} preview={preview} />}
        />
        <FeatureCard
          href={routes.product}
          tone="profit"
          icon={TrendingUp}
          label={profit.label}
          title={profit.title}
          text={profit.text}
          illustration={<ProfitIllustration text={profit} />}
        />
      </div>
    </Container>
  );
}
