import type { ShotName } from "./shots";

/**
 * Rehber metinlerinde iki işaret kullanılır:
 *   **kalın**            ekrandaki düğme, alan ve menü adları
 *   [yazı](rehber-adı)   başka bir rehbere bağlantı ([yazı](rehber-adı#bolum) da olur)
 * Rehber adları, bölüm kimlikleri ve görüntüler bütün dillerde aynıdır; yalnızca metinler çevrilir.
 */
export type Block =
  | { p: string }
  | { steps: string[] }
  | { list: string[] }
  /** Bir önceki görüntüdeki numaralı işaretlerin açıklaması. */
  | { legend: string[] }
  | { shot: ShotName; alt: string }
  /** Yan yana iki telefon görüntüsü. */
  | { phones: { shot: ShotName; alt: string }[] }
  | { tip: string }
  | { info: string }
  | { warning: string }
  | { table: { head: string[]; rows: string[][] } };

export type Section = {
  id: string;
  title: string;
  blocks: Block[];
};

/** Özelliğin hangi paketle geldiği; boşsa bütün paketlerde vardır. */
export type PackageKey = "commercial" | "compliance" | "external" | "analytics";

export type Guide = {
  /** Adresi. Paneldeki “Rehber” bağlantıları da bunu kullanır (`seferhane-fe/src/modules/registry.ts`); değişirse orada da değişmeli. */
  slug: string;
  title: string;
  /** Kartlarda, aramada ve başlığın altında görünen tek cümle. */
  description: string;
  /** Ne işe yarar? */
  purpose: string;
  /** Hangi işlemler için gerekli? */
  when: string[];
  /** Kimler kullanır? */
  who: string;
  /** Paneldeki yeri. */
  place: string;
  plan?: PackageKey;
  /** Başlamadan önce hazır olması gerekenler. */
  before?: string[];
  sections: Section[];
  /** İlgili rehberlerin adları. */
  related?: string[];
  /** Aramada bulunması için ek sözcükler. */
  keywords?: string;
};

export type GuideCategory = {
  id: string;
  title: string;
  description: string;
  guides: Guide[];
};

type GuideList = { title: string; description: string; slugs: string[] };

/** Akademinin bir dildeki bütün içeriği. */
export type AcademyContent = {
  categories: GuideCategory[];
  /** Paket bilgisinin okuyucuya söylenişi. */
  packageNotes: Record<PackageKey, string>;
  /** Akademi ana sayfasındaki sıralı kurulum yolu. */
  setupStages: GuideList[];
  /** Panel kullanılırken hangi rehbere ne zaman dönülür? */
  routines: GuideList[];
};
