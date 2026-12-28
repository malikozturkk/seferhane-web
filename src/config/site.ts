import type { Messages } from "@/i18n/messages";

/** Dilden bağımsız adresler; `@/i18n/Link` ve `localePath` açık olan dilin önekini ekler. */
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

export const mainNav = (text: Messages["header"]): NavItem[] => [
  { href: routes.product, label: text.product },
  { href: routes.academy, label: text.academy, tag: text.academyTag },
  { href: routes.pricing, label: text.pricing },
];

export const siteConfig = {
  name: "Seferhane",
  /** Sitenin yayındaki adresi (canonical, sitemap ve Open Graph için). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seferhane.com",
  /** Yönetim paneline giriş adresi (merkezi giriş hub'ı). */
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://panel.seferhane.com",
} as const;
