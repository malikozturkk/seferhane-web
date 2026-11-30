import type { Metadata } from "next";
import { CallToAction } from "@/components/call-to-action/CallToAction";
import { routes } from "@/config/site";
import { AcademyTeaser } from "@/features/home/AcademyTeaser";
import { FeaturesSection } from "@/features/home/FeaturesSection";
import { HeroSection } from "@/features/home/HeroSection";
import { SegmentsSection } from "@/features/home/SegmentsSection";
import { StorySection } from "@/features/home/StorySection";

export const metadata: Metadata = {
  title: { absolute: "Lojistiğin tamamı tek merkezde · Seferhane" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SegmentsSection />
      <FeaturesSection />
      <StorySection />
      <AcademyTeaser />
      <CallToAction
        contactTitle="Seferhane ile tanışın"
        secondaryHref={routes.pricing}
        secondaryLabel="Paketleri inceleyin"
      />
    </>
  );
}
