import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AcademyHelp } from "@/features/academy/AcademyHelp";
import { AcademyHero } from "@/features/academy/AcademyHero";
import { LessonLibrary } from "@/features/academy/LessonLibrary";
import { SetupPath } from "@/features/academy/SetupPath";

export const metadata: Metadata = {
  title: "Akademi",
};

export default function AcademyPage() {
  return (
    <>
      <AcademyHero />
      <Container as="section" section>
        <SectionHeading
          overline="KURULUM YOLU"
          title={
            <>
              Sıfırdan canlıya,
              <br />
              dört adımda.
            </>
          }
          description="Seferhane’yi yeni satın alan bir şirket için sıralı kurulum rehberleri: şirket ayarları, kullanıcılar, araç & şoför tanımları ve veri aktarımı."
        />
        <SetupPath />
      </Container>
      <LessonLibrary />
      <AcademyHelp />
    </>
  );
}
