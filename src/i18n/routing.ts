import { isLocale, locales, type Locale } from "./config";

/** Site içi adresi dilin adresine çevirir: "/pricing" → "/en/pricing". "#bolum" ve dış adresler aynen kalır. */
export function localePath(locale: Locale, path: string) {
  const { prefix } = locales[locale];
  if (!prefix || !path.startsWith("/")) return path;
  return path === "/" ? prefix : `${prefix}${path}`;
}

/**
 * Adresin dilden bağımsız hâli: "/en/pricing" → "/pricing". Varsayılan dilin sayfaları derlemede "/tr/…"
 * olarak üretildiği için onun kodu da ayıklanır; sunucu ile tarayıcı böylece aynı sonucu bulur.
 */
export function stripLocale(pathname: string) {
  const [, first, ...rest] = pathname.split("/");
  return first && isLocale(first) ? `/${rest.join("/")}` : pathname;
}
