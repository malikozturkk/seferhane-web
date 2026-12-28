import { account } from "./account";
import { compliance } from "./compliance";
import { customers } from "./customers";
import { finance } from "./finance";
import { fleet } from "./fleet";
import { gettingStarted } from "./getting-started";
import { management } from "./management";
import { operations } from "./operations";
import { portal } from "./portal";
import { setup } from "./setup";
import type { Block, Guide, GuideCategory, PackageKey } from "./types";

/** Rehberlerin sırası: ilk girişten günlük işe, oradan ay sonuna. */
export const guideCategories: GuideCategory[] = [
  gettingStarted,
  setup,
  operations,
  compliance,
  fleet,
  customers,
  finance,
  management,
  portal,
  account,
];

/** Metinlerin panelle son karşılaştırıldığı gün. */
export const guidesUpdatedAt = "28 Aralık 2026";

export type PlacedGuide = Guide & { category: Pick<GuideCategory, "id" | "title"> };

export const guides: PlacedGuide[] = guideCategories.flatMap(({ id, title, guides: items }) =>
  items.map((guide) => ({ ...guide, category: { id, title } })),
);

const bySlug = new Map(guides.map((guide) => [guide.slug, guide]));

export const getGuide = (slug: string) => bySlug.get(slug);

export function getNeighbours(slug: string) {
  const index = guides.findIndex((guide) => guide.slug === slug);
  return { previous: guides[index - 1], next: guides[index + 1] };
}

export const getRelated = (guide: Guide) =>
  (guide.related ?? []).flatMap((slug) => bySlug.get(slug) ?? []);

/** Paket bilgisinin okuyucuya söylenişi. */
export const packageNotes: Record<PackageKey, string> = {
  commercial: "Profesyonel ve Kurumsal pakette var; Başlangıç’a Ticari eklentisiyle eklenir.",
  compliance: "Profesyonel ve Kurumsal pakette var; Başlangıç’a Uyum eklentisiyle eklenir.",
  external: "Kurumsal pakette var; Profesyonel’e Dış dünya eklentisiyle eklenir.",
  analytics: "Kurumsal pakette var; Profesyonel’e Analitik & otomasyon eklentisiyle eklenir.",
};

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

/** Menünün ve kartların ihtiyacı kadarı; istemciye rehberin tamamı gitmez. */
export type NavCategory = { id: string; title: string; guides: { slug: string; title: string }[] };

export const guideNav: NavCategory[] = guideCategories.map(({ id, title, guides: items }) => ({
  id,
  title,
  guides: items.map((guide) => ({ slug: guide.slug, title: guide.title })),
}));

/** Akademi ana sayfasındaki sıralı kurulum yolu. */
export const setupStages: { title: string; description: string; slugs: string[] }[] = [
  {
    title: "Şirketi tanımlayın",
    description: "Giriş yapın, şirket bilgilerini ve belge kurallarını girin.",
    slugs: ["sign-in", "setup-company", "required-documents", "notifications"],
  },
  {
    title: "Ekibi ve filoyu ekleyin",
    description: "Kullanıcılar, şoförler, araçlar ve belgeleri; listeniz varsa Excel’den aktarın.",
    slugs: ["setup-users", "setup-data-import", "setup-employees", "setup-vehicles", "upload-documents"],
  },
  {
    title: "Müşterileri girin",
    description: "Müşteri kartları, anlaşmalı fiyatlar ve açık bakiyeler.",
    slugs: ["setup-customers", "tariffs", "customer-accounts"],
  },
  {
    title: "İlk seferi tamamlayın",
    description: "Seferi açın, ilerletin, kapatın ve faturaya gönderin.",
    slugs: ["first-trip", "driver-dispatch", "trip-file", "trip-documents", "trip-costs", "trip-closing", "invoices"],
  },
];

/** Panel kullanılırken hangi rehbere ne zaman dönülür? */
export const routines: { title: string; description: string; slugs: string[] }[] = [
  { title: "Her gün", description: "Sefer planlayan ve yürüten ekip için", slugs: ["dashboard", "planning", "driver-dispatch", "trip-file", "trip-documents", "tasks"] },
  { title: "Her hafta", description: "Yaklaşan işleri kaçırmamak için", slugs: ["expiring-documents", "maintenance", "collections", "quotes", "claims"] },
  { title: "Ay sonunda", description: "Hesabı kapatırken ve değerlendirirken", slugs: ["invoices", "account-statement", "trip-profitability", "vehicle-costs", "reports", "driver-performance"] },
];
