"use client";

import { ArrowRight, Check } from "lucide-react";
import { routes } from "@/config/site";
import { useMessages } from "@/i18n/client";
import { Link } from "@/i18n/Link";
import { cx, fill } from "@/lib/format";
import { useCompletedGuides } from "./useCompletedGuides";
import styles from "./SetupPath.module.css";

type Stage = { title: string; description: string; guides: { slug: string; title: string }[] };

/** Sıfırdan başlayan şirketin izleyeceği sıra; tamamlanan adımlar işaretli görünür. */
export function SetupPath({ stages }: { stages: Stage[] }) {
  const { progress: text } = useMessages("guides");
  const { completed } = useCompletedGuides();
  const steps = stages.flatMap((stage) => stage.guides);
  const done = steps.filter((step) => completed.has(step.slug)).length;
  const upcoming = steps.find((step) => !completed.has(step.slug));

  return (
    <>
      <div className={styles.progress}>
        <div className={styles.track} role="progressbar" aria-label={text.label} aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={done}>
          <span style={{ width: `${(done / steps.length) * 100}%` }} />
        </div>
        <p>{fill(done ? text.done : text.total, { total: steps.length, done })}</p>
        {upcoming && done > 0 && (
          <Link href={routes.guide(upcoming.slug)}>
            {fill(text.resume, { title: upcoming.title })}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>
      <ol className={styles.stages}>
        {stages.map((stage, i) => (
          <li key={stage.title} className={styles.stage}>
            <span className={styles.number} aria-hidden="true">
              {i + 1}
            </span>
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
            <ol className={styles.steps}>
              {stage.guides.map((guide) => {
                const isDone = completed.has(guide.slug);
                return (
                  <li key={guide.slug}>
                    <Link href={routes.guide(guide.slug)} className={cx(isDone && styles.done)}>
                      <span className={styles.tick}>{isDone && <Check size={12} strokeWidth={3} aria-label={text.completed} />}</span>
                      {guide.title}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
    </>
  );
}
