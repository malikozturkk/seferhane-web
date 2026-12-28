import type { NextConfig } from "next";
import { defaultLocale, localeCodes } from "./src/i18n/config";

const otherLocales = localeCodes.filter((locale) => locale !== defaultLocale);

/** Eski Türkçe akademi adresleri → bugünkü rehberler (paylaşılmış linkler kırılmasın). */
const legacyGuideSlugs: [string, string][] = [
  ["kurulum-sirket", "setup-company"],
  ["kurulum-kullanici", "setup-users"],
  ["kurulum-arac", "setup-vehicles"],
  ["kurulum-veri", "setup-data-import"],
  ["ilk-sefer", "first-trip"],
  ["sefer-kapanis", "trip-closing"],
  ["belge-uyum", "document-compliance"],
  ["sefer-kari", "trip-profitability"],
  ["cari-hesaplar", "customer-accounts"],
  ["arac-maliyet", "vehicle-costs"],
  ["gorev-akis", "tasks"],
  ["raporlar", "reports"],
  ["portal-kullanim", "customer-portal"],
  ["pod-whatsapp", "trip-documents"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async redirects() {
    return [
      ...legacyGuideSlugs.map(([from, to]) => ({ source: `/akademi/${from}`, destination: `/academy/${to}`, permanent: true })),
      { source: "/academy/pod-whatsapp", destination: "/academy/trip-documents", permanent: true },
      { source: "/academy/task-flows", destination: "/academy/tasks", permanent: true },
      { source: "/akademi", destination: "/academy", permanent: true },
      { source: "/urun", destination: "/product", permanent: true },
      { source: "/fiyatlandirma", destination: "/pricing", permanent: true },
      // Varsayılan dil kök adrestedir; aynı sayfa ikinci bir adreste görünmesin.
      { source: `/${defaultLocale}`, destination: "/", permanent: true },
      { source: `/${defaultLocale}/:path+`, destination: "/:path+", permanent: true },
    ];
  },
  /** Sayfalar `app/[lang]` altındadır: öneksiz adresler varsayılan dile, karşılığı olmayanlar o dilin 404 sayfasına gider. */
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: `/${defaultLocale}` },
        { source: `/:path((?!(?:_next|${otherLocales.join("|")})(?:/|$)).*)`, destination: `/${defaultLocale}/:path` },
      ],
      fallback: [
        ...otherLocales.map((locale) => ({ source: `/${locale}/:path*`, destination: `/${locale}/404` })),
        { source: "/:path*", destination: `/${defaultLocale}/404` },
      ],
    };
  },
};

export default nextConfig;
