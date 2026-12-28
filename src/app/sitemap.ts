import type { MetadataRoute } from "next";
import { routes, siteConfig } from "@/config/site";
import { getAcademy } from "@/content/academy";
import { defaultLocale, localeCodes } from "@/i18n/config";
import { languageAlternates } from "@/i18n/metadata";
import { localePath } from "@/i18n/routing";

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    routes.home,
    routes.product,
    routes.academy,
    routes.pricing,
    ...getAcademy(defaultLocale).guides.map((guide) => routes.guide(guide.slug)),
  ];

  return localeCodes.flatMap((locale) =>
    paths.map((path) => ({
      url: absolute(localePath(locale, path)),
      priority: path === routes.home ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([language, url]) => [language, absolute(url)]),
        ),
      },
    })),
  );
}
