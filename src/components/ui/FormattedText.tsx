import type { ReactNode } from "react";

/** Sözlük metinlerindeki işaretleri çizer: \n satır sonu, *vurgu*, **kalın**. */
export function FormattedText({ children }: { children: string }): ReactNode {
  return children.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\n)/g).map((part, i) => {
    if (part === "\n") return <br key={i} />;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}
