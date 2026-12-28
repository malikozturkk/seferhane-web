import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { defaultLocale, localeCodes, locales } from "./config";
import { localePath } from "./routing";
import { getLocale } from "./server";

/** Bir sayfanın bütün dillerdeki adresleri (hreflang). */
export const languageAlternates = (path: string): Record<string, string> => ({
  ...Object.fromEntries(localeCodes.map((locale) => [locale, localePath(locale, path)])),
  "x-default": localePath(defaultLocale, path),
});

type PageMetadata = Pick<Metadata, "title" | "description"> & {
  /** Dilden bağımsız adres (`routes`). */
  path: string;
};

/** Sayfanın başlığı ile canonical, hreflang ve Open Graph adresleri. */
export async function pageMetadata({ path, ...metadata }: PageMetadata): Promise<Metadata> {
  const locale = await getLocale();
  const url = localePath(locale, path);

  return {
    ...metadata,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url,
      locale: locales[locale].openGraph,
      alternateLocale: localeCodes.filter((code) => code !== locale).map((code) => locales[code].openGraph),
    },
  };
}
