import type { NextConfig } from "next";

/** Eski Türkçe akademi adresleri → İngilizce karşılıkları (paylaşılmış linkler kırılmasın). */
const legacyLessonSlugs: [string, string][] = [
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
  ["gorev-akis", "task-flows"],
  ["raporlar", "reports"],
  ["portal-kullanim", "customer-portal"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async redirects() {
    return [
      ...legacyLessonSlugs.map(([from, to]) => ({ source: `/akademi/${from}`, destination: `/academy/${to}`, permanent: true })),
      { source: "/akademi/pod-whatsapp", destination: "/academy/pod-whatsapp", permanent: true },
      { source: "/akademi", destination: "/academy", permanent: true },
      { source: "/urun", destination: "/product", permanent: true },
      { source: "/fiyatlandirma", destination: "/pricing", permanent: true },
    ];
  },
};

export default nextConfig;
