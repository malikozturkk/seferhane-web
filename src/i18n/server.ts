import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import { messages } from "./messages";

/** Açılan sayfanın dili (sunucu bileşenleri için; istemcide `useLocale`). */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!value || !isLocale(value)) notFound();
  return value;
}

/** Açılan sayfanın dilindeki metinler (sunucu bileşenleri için; istemcide `useMessages`). */
export const getMessages = async () => messages[await getLocale()];
