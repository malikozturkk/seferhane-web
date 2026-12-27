import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/content/academy";
import { GuideArticle } from "@/features/academy/GuideArticle";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/academy/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  return guide ? { title: `${guide.title} · Akademi`, description: guide.description } : {};
}

export default async function GuidePage({ params }: PageProps<"/academy/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return <GuideArticle guide={guide} />;
}
