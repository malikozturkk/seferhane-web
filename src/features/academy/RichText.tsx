import type { ReactNode } from "react";
import { routes } from "@/config/site";
import { Link } from "@/i18n/Link";

/** Rehber metinlerindeki **kalın** ve [bağlantı](rehber) işaretlerini çizer. */
export function RichText({ children }: { children: string }): ReactNode {
  return children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <Link key={i} href={routes.guide(link[2])}>
          {link[1]}
        </Link>
      );
    }
    return part;
  });
}
