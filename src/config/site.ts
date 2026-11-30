export const routes = {
  home: "/",
  product: "/urun",
  academy: "/akademi",
  pricing: "/fiyatlandirma",
  lesson: (slug: string) => `/akademi/${slug}`,
} as const;

export type NavItem = {
  href: string;
  label: string;
  tag?: string;
};

export const mainNav: NavItem[] = [
  { href: routes.product, label: "Ürün" },
  { href: routes.academy, label: "Akademi", tag: "ÖĞRENİN" },
  { href: routes.pricing, label: "Fiyatlandırma" },
];

export const siteConfig = {
  name: "Seferhane",
  description:
    "Seferhane — Sefer planından kâra kadar, lojistiğin tamamı tek ekranda.",
  /** Sitenin yayındaki adresi (canonical, sitemap ve Open Graph için). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seferhane.com",
  /** Yönetim paneline giriş adresi. */
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.seferhane.com",
} as const;
