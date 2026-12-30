import { defaultLocale, type Locale } from "@/i18n/config";
import { shots, type ShotName } from "./shots";

export type ShotImage = { src: string; width: number; height: number };

/** Panel görüntüsünün okuyucunun dilindeki hâli: `public/academy/<ad>.webp`, öteki dillerde `public/academy/<dil>/<ad>.webp`. */
export function getShot(locale: Locale, name: ShotName): ShotImage {
  const [width, height] = shots[locale][name];
  const folder = locale === defaultLocale ? "" : `${locale}/`;
  return { src: `/academy/${folder}${name}.webp`, width, height };
}
