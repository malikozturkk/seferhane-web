import { blockText, guides, plainText } from "./index";

/** Aramanın istemciye indirdiği dizin; yalnızca arama açılınca istenir. */
export type SearchEntry = {
  slug: string;
  title: string;
  category: string;
  description: string;
  keywords: string;
  sections: { id: string; title: string; text: string }[];
};

export const searchIndex: SearchEntry[] = guides.map((guide) => ({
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
