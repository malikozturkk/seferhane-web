import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routes } from "@/config/site";
import { getAcademy } from "@/content/academy";
import { GuideArticle } from "@/features/academy/GuideArticle";
import { pageMetadata } from "@/i18n/metadata";
import { getLocale, getMessages } from "@/i18n/server";
import { fill } from "@/lib/format";

export async function generateStaticParams() {
  return getAcademy(await getLocale()).guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/academy/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getAcademy(await getLocale()).getGuide(slug);
  if (!guide) return {};

  const { academy: text } = await getMessages();
  return pageMetadata({
    path: routes.guide(slug),
    title: fill(text.guideMetaTitle, { title: guide.title }),
    description: guide.description,
  });
}

export default async function GuidePage({ params }: PageProps<"/[lang]/academy/[slug]">) {
  const { slug } = await params;
  const guide = getAcademy(await getLocale()).getGuide(slug);
  if (!guide) notFound();

  return <GuideArticle guide={guide} />;
}
