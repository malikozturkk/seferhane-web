import type { Locale } from "@/i18n/config";
import { blockText, getAcademy, plainText } from "./index";

/** Aramanın istemciye indirdiği dizin; yalnızca arama açılınca istenir. */
export type SearchEntry = {
  slug: string;
  title: string;
  category: string;
  description: string;
  keywords: string;
  sections: { id: string; title: string; text: string }[];
};

export const buildSearchIndex = (locale: Locale): SearchEntry[] =>
  getAcademy(locale).guides.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    category: guide.category.title,
    description: guide.description,
    keywords: guide.keywords ?? "",
    sections: guide.sections.map((section) => ({
      id: section.id,
      title: section.title,
      text: plainText(section.blocks.map(blockText).join(" ")).replace(/\s+/g, " ").trim(),
    })),
  }));
