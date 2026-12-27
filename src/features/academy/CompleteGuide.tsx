"use client";

import { Check, Circle } from "lucide-react";
import { cx } from "@/lib/format";
import { useCompletedGuides } from "./useCompletedGuides";
import styles from "./CompleteGuide.module.css";

export function CompleteGuide({ slug }: { slug: string }) {
  const { completed, toggle } = useCompletedGuides();
  const done = completed.has(slug);

  return (
    <div className={cx(styles.complete, done && styles.done)}>
      <div>
        <p className={styles.title}>{done ? "Bu rehberi tamamladınız." : "Bu adımı bitirdiniz mi?"}</p>
        <p className={styles.text}>İşaretler bu tarayıcıda saklanır; nerede kaldığınızı görürsünüz.</p>
      </div>
      <button type="button" className={styles.button} aria-pressed={done} onClick={() => toggle(slug)}>
        {done ? <Check size={17} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
        {done ? "Tamamlandı" : "Tamamladım"}
      </button>
    </div>
  );
}
