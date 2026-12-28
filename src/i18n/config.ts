type LocaleConfig = {
  /** Dilin kendi adı; dil seçicide görünür. */
  label: string;
  /** Adres öneki; varsayılan dil kök adreste durur. */
  prefix: string;
  /** Sayı ve tarih biçimi. */
  intl: string;
  /** Open Graph dil kodu. */
  openGraph: string;
};

/**
 * Sitenin dilleri. Yeni bir dil buraya eklenince rotalar, yönlendirmeler, hreflang, sitemap ve dil seçici
 * kendiliğinden güncellenir; eksik kalan metinleri TypeScript gösterir (README "Diller").
 */
export const locales = {
  tr: { label: "Türkçe", prefix: "", intl: "tr-TR", openGraph: "tr_TR" },
  en: { label: "English", prefix: "/en", intl: "en-GB", openGraph: "en_GB" },
} as const satisfies Record<string, LocaleConfig>;

export type Locale = keyof typeof locales;

export const defaultLocale: Locale = "tr";

export const localeCodes = Object.keys(locales) as Locale[];

export const isLocale = (value: string): value is Locale => Object.hasOwn(locales, value);
