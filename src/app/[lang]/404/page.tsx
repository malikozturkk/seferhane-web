import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "@/i18n/server";

/** Sayfa hiç çizilmez, doğrudan 404 döner; anlık geçiş denetimine konu değildir. */
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { notFound: text } = await getMessages();
  return { title: text.metaTitle, robots: { index: false } };
}

/** Karşılığı olmayan adresler `next.config.ts` ile buraya düşer; 404 sayfası böylece adresin dilinde açılır. */
export default function UnmatchedPage() {
  notFound();
}
