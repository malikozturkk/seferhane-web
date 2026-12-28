import type { Metadata } from "next";
import { routes } from "@/config/site";
import { getAcademy } from "@/content/academy";
import { AcademyHelp } from "@/features/academy/AcademyHelp";
import { AcademyHero } from "@/features/academy/AcademyHero";
import { AcademySection } from "@/features/academy/AcademySection";
import { CategoryGrid } from "@/features/academy/CategoryGrid";
import { Routines } from "@/features/academy/Routines";
import { SetupPath } from "@/features/academy/SetupPath";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale, getMessages } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { academy: text } = await getMessages();
  return pageMetadata({ path: routes.academy, title: text.metaTitle, description: text.metaDescription });
}

export default async function AcademyPage() {
  const { academy: text } = await getMessages();
  const { getGuide, setupStages } = getAcademy(await getLocale());

  const stages = setupStages.map(({ title, description, slugs }) => ({
    title,
    description,
    guides: slugs.flatMap((slug) => {
      const guide = getGuide(slug);
      return guide ? { slug, title: guide.title } : [];
    }),
  }));

  return (
    <>
      <AcademyHero />
      <AcademySection id="kurulum" title={text.setup.title} description={text.setup.description}>
        <SetupPath stages={stages} />
      </AcademySection>
      <AcademySection id="rehberler" tinted title={text.all.title} description={text.all.description}>
        <CategoryGrid />
      </AcademySection>
      <AcademySection title={text.routines.title} description={text.routines.description}>
        <Routines />
      </AcademySection>
      <AcademyHelp />
    </>
  );
}
