import { Route, ShieldCheck, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/config/site";
import { FeatureCard } from "./FeatureCard";
import { DocumentsIllustration, PlanningIllustration, ProfitIllustration } from "./FeatureIllustrations";
import styles from "./FeaturesSection.module.css";

export function FeaturesSection() {
  return (
    <Container as="section" section>
      <SectionHeading
        overline="DAHA AZ KARMAŞA. DAHA ÇOK KONTROL."
        title={
          <>
            Parçalar değil,
            <br />
            birlikte çalışan bir operasyon.
          </>
        }
        description="Dağınık tabloları, kaybolan evrakı ve bitmeyen telefon trafiğini geride bırakın. Her bilgi, ait olduğu yerde."
      />
      <div className={styles.grid}>
        <FeatureCard
          href={routes.product}
          tone="planning"
          icon={Route}
          label="PLANLI"
          title="Her seferin bir planı var."
          text="Yükü, aracı ve şoförü uygunluk kontrolüyle eşleştirin. Gününüzü tek tahtadan yönetin."
          illustration={<PlanningIllustration />}
        />
        <FeatureCard
          href={routes.product}
          tone="documents"
          icon={ShieldCheck}
          label="YERİNDE"
          title="Evrakınız yolda kalmasın."
          text="POD’dan sigortaya, tüm belgeler bağlı dosyada. Süreler dolmadan haberiniz olsun."
          illustration={<DocumentsIllustration />}
        />
        <FeatureCard
          href={routes.product}
          tone="profit"
          icon={TrendingUp}
          label="GÖRÜNÜR"
          title="Her seferin karşılığını bilin."
          text="Gelir ve giderleri kaynağında toplayın. Kârınızı ay sonunda değil, sefer anında görün."
          illustration={<ProfitIllustration />}
        />
      </div>
    </Container>
  );
}
