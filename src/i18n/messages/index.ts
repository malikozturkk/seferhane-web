import type { Locale } from "../config";
import { en } from "./en";
import { tr } from "./tr";

/** Metinlerin biçimini Türkçe sözlük belirler; öteki diller aynı anahtarları taşımak zorundadır. */
export type Messages = typeof tr;

export const messages: Record<Locale, Messages> = { tr, en };
