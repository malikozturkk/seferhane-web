export const routes = {
  home: "/",
  product: "/product",
  academy: "/academy",
  pricing: "/pricing",
  guide: (slug: string) => `/academy/${slug}`,
  /** Akademi aramasının indirdiği dizin. */
  academySearch: "/academy/search.json",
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
  /** Yönetim paneline giriş adresi (merkezi giriş hub'ı). */
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://panel.seferhane.com",
} as const;
