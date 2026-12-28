import { notFound } from "next/navigation";
import { buildSearchIndex } from "@/content/academy/search";
import { isLocale, localeCodes } from "@/i18n/config";

export const generateStaticParams = () => localeCodes.map((lang) => ({ lang }));

/** Akademi aramasının dizini; her dil için derlemede bir kez üretilir. */
export async function GET(_request: Request, { params }: RouteContext<"/[lang]/academy/search.json">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return Response.json(buildSearchIndex(lang));
}
