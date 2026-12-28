import { routes } from "@/config/site";
import type { SearchEntry } from "@/content/academy/search";

export type SearchHit = { href: string; title: string; category: string; detail: string };

/** "Şoför" ile "sofor" aynı sayılır. */
const fold = (text: string) =>
  text
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

type Indexed = {
  entry: SearchEntry;
  title: string;
  keywords: string;
  description: string;
  sections: { id: string; heading: string; title: string; text: string }[];
};

export const prepareIndex = (entries: SearchEntry[]): Indexed[] =>
  entries.map((entry) => ({
    entry,
    title: fold(entry.title),
    keywords: fold(entry.keywords),
    description: fold(entry.description),
    sections: entry.sections.map((section) => ({
      id: section.id,
      heading: section.title,
      title: fold(section.title),
      text: fold(section.text),
    })),
  }));

/** Sözcük başındaki eşleşme, sözcük içindekinden değerlidir. */
const matches = (text: string, term: string, whole: number, inside: number) => {
  const at = text.indexOf(term);
  if (at < 0) return 0;
  return at === 0 || text.includes(` ${term}`) ? whole : inside;
};

export function searchGuides(index: Indexed[], query: string, limit = 8): SearchHit[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];

  return index
    .flatMap((item) => {
      let score = 0;
      const perSection = item.sections.map(() => 0);
      for (const term of terms) {
        const own =
          matches(item.title, term, 12, 6) +
          matches(item.keywords, term, 7, 3) +
          matches(item.description, term, 4, 2);
        const inSections = item.sections.map(
          (section) => matches(section.title, term, 6, 3) + matches(section.text, term, 2, 1),
        );
        const best = Math.max(0, ...inSections);
        if (!own && !best) return [];
        score += own + best;
        inSections.forEach((value, i) => (perSection[i] += value));
      }

      const strongest = Math.max(...perSection);
      const section = strongest >= 5 ? item.sections[perSection.indexOf(strongest)] : undefined;
      const { slug, title, category, description } = item.entry;
      return [
        {
          score,
          hit: {
            href: routes.guide(section ? `${slug}#${section.id}` : slug),
            title,
            category,
            detail: section ? section.heading : description,
          },
        },
      ];
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ hit }) => hit);
}
