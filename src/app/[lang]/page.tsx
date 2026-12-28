import type { Metadata } from "next";
import { CallToAction } from "@/components/call-to-action/CallToAction";
import { routes } from "@/config/site";
import { AcademyTeaser } from "@/features/home/AcademyTeaser";
import { FeaturesSection } from "@/features/home/FeaturesSection";
import { HeroSection } from "@/features/home/HeroSection";
import { SegmentsSection } from "@/features/home/SegmentsSection";
import { StorySection } from "@/features/home/StorySection";
import { pageMetadata } from "@/i18n/metadata";
import { getMessages } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { home } = await getMessages();
  return pageMetadata({ path: routes.home, title: { absolute: home.metaTitle } });
}

export default async function HomePage() {
  const { home } = await getMessages();

  return (
    <>
      <HeroSection />
      <SegmentsSection />
      <FeaturesSection />
      <StorySection />
      <AcademyTeaser />
      <CallToAction
        contactTitle={home.contactTitle}
        secondaryHref={routes.pricing}
        secondaryLabel={home.secondaryAction}
      />
    </>
  );
}
