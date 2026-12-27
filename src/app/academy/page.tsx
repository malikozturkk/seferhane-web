import type { Metadata } from "next";
import { getGuide, setupStages } from "@/content/academy";
import { AcademyHelp } from "@/features/academy/AcademyHelp";
import { AcademyHero } from "@/features/academy/AcademyHero";
import { AcademySection } from "@/features/academy/AcademySection";
import { CategoryGrid } from "@/features/academy/CategoryGrid";
import { Routines } from "@/features/academy/Routines";
import { SetupPath } from "@/features/academy/SetupPath";

export const metadata: Metadata = {
  title: "Akademi · Kullanım rehberi",
  description:
    "Seferhane panelinin adım adım kullanım rehberi: kurulum, sefer, belge, filo, müşteri, fatura ve raporlar; gerçek ekran görüntüleriyle.",
};

const stages = setupStages.map(({ title, description, slugs }) => ({
  title,
  description,
  guides: slugs.flatMap((slug) => {
    const guide = getGuide(slug);
    return guide ? { slug, title: guide.title } : [];
  }),
}));

export default function AcademyPage() {
  return (
    <>
      <AcademyHero />
      <AcademySection
        id="kurulum"
        title="Sıfırdan başlıyorsanız bu sırayı izleyin"
        description="Dört aşamanın sonunda paneliniz kurulmuş, ilk seferiniz faturaya hazır olur. Bitirdiğiniz rehberi “Tamamladım” diye işaretleyin, kaldığınız yerden devam edin."
      >
        <SetupPath stages={stages} />
      </AcademySection>
      <AcademySection
        id="rehberler"
        tinted
        title="Bütün rehberler"
        description="Modüller, paneldeki menü sırasıyla kategorilere ayrıldı."
      >
        <CategoryGrid />
      </AcademySection>
      <AcademySection title="Ne zaman, neye bakmalı?" description="Kurulum bittikten sonra en sık dönülen rehberler.">
        <Routines />
      </AcademySection>
      <AcademyHelp />
    </>
  );
}
