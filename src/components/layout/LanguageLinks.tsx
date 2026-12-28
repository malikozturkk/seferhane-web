"use client";

import { usePathname } from "next/navigation";
import { useLocale, useMessages } from "@/i18n/client";
import { localeCodes, locales } from "@/i18n/config";
import { localePath, stripLocale } from "@/i18n/routing";

/**
 * Açık olan sayfanın öteki dillerdeki adresleri. Bilerek düz <a>: dil değişince sayfa baştan yüklenir. Next'in ön yüklemesi
 * `/en/pricing`i gördükten sonra `/pricing`i de `/[lang]` sayfası sanıp aynı isteği durmadan yineliyor.
 */
export function LanguageLinks({ className }: { className?: string }) {
  const current = useLocale();
  const text = useMessages("header");
  const path = stripLocale(usePathname());

  return (
    <ul className={className} aria-label={text.language}>
      {localeCodes.map((locale) => (
        <li key={locale}>
          <a
            href={localePath(locale, path)}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            // 404 sayfası bütün adresler için bir kez üretilir; gerçek adresi yalnızca tarayıcı bilir.
            suppressHydrationWarning
          >
            {locales[locale].label}
          </a>
        </li>
      ))}
    </ul>
  );
}
