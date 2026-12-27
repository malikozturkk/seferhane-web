import { searchIndex } from "@/content/academy/search";

/** Akademi aramasının dizini; derlemede bir kez üretilir. */
export function GET() {
  return Response.json(searchIndex);
}
