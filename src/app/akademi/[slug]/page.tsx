import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLesson, getNextLesson, lessons } from "@/content/lessons";
import { LessonView } from "@/features/academy/LessonView";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: PageProps<"/akademi/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  return lesson ? { title: lesson.title, description: lesson.description } : {};
}

export default async function LessonPage({ params }: PageProps<"/akademi/[slug]">) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  return <LessonView key={lesson.slug} lesson={lesson} nextLesson={getNextLesson(lesson.slug)} />;
}
