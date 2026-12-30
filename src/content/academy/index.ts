import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { tr } from "./tr";
import type { AcademyContent, Block, Guide, GuideCategory } from "./types";

/** Metinlerin panelle son karşılaştırıldığı gün. */
export const guidesUpdatedAt = "2026-12-30";

export type PlacedGuide = Guide & { category: Pick<GuideCategory, "id" | "title"> };

/** Menünün ve kartların ihtiyacı kadarı; istemciye rehberin tamamı gitmez. */
export type NavCategory = { id: string; title: string; guides: { slug: string; title: string }[] };

function createAcademy(content: AcademyContent) {
  const guides: PlacedGuide[] = content.categories.flatMap(({ id, title, guides: items }) =>
    items.map((guide) => ({ ...guide, category: { id, title } })),
  );
  const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));
  const nav: NavCategory[] = content.categories.map(({ id, title, guides: items }) => ({
    id,
    title,
    guides: items.map((guide) => ({ slug: guide.slug, title: guide.title })),
  }));

  return {
    ...content,
    guides,
    nav,
    getGuide: (slug: string) => bySlug.get(slug),
    getNeighbours(slug: string) {
      const index = guides.findIndex((guide) => guide.slug === slug);
      return { previous: guides[index - 1], next: guides[index + 1] };
    },
    getRelated: (guide: Guide) => (guide.related ?? []).flatMap((slug) => bySlug.get(slug) ?? []),
  };
}

export type Academy = ReturnType<typeof createAcademy>;

const academies: Record<Locale, Academy> = { tr: createAcademy(tr), en: createAcademy(en) };

/** Rehberler, istenen dilde. Bütün diller aynı rehberleri, bölümleri ve görüntüleri taşır (`npm run check:i18n`). */
export const getAcademy = (locale: Locale) => academies[locale];

/** İçe bağlantı ve kalın işaretleri olmadan düz yazı. */
export const plainText = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

export function blockText(block: Block): string {
  if ("p" in block) return block.p;
  if ("steps" in block) return block.steps.join(" ");
  if ("list" in block) return block.list.join(" ");
  if ("legend" in block) return block.legend.join(" ");
  if ("shot" in block || "phones" in block) return "";
  if ("tip" in block) return block.tip;
  if ("info" in block) return block.info;
  if ("warning" in block) return block.warning;
  return [block.table.head, ...block.table.rows].flat().join(" ");
}

/** Dakikada 180 sözcük ve her görüntü için 8 saniye. */
export function readingMinutes(guide: Guide) {
  const blocks = guide.sections.flatMap((section) => section.blocks);
  const words = blocks.map(blockText).join(" ").split(/\s+/).length;
  const shots = blocks.filter((block) => "shot" in block || "phones" in block).length;
  return Math.max(1, Math.round(words / 180 + (shots * 8) / 60));
}
