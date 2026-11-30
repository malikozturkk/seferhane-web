"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import { routes } from "@/config/site";
import { setupLessons } from "@/content/lessons";
import { padStep } from "@/lib/format";
import { useCompletedLessons } from "./useCompletedLessons";
import styles from "./SetupPath.module.css";

export function SetupPath() {
  const { isCompleted } = useCompletedLessons();

  return (
    <ol className={styles.path}>
      {setupLessons.map((lesson, index) => {
        const done = isCompleted(lesson.slug);
        return (
          <li key={lesson.slug}>
            <Link href={routes.lesson(lesson.slug)} className={styles.step}>
              <span className={styles.number}>{done ? <Check size={15} /> : padStep(index)}</span>
              <span className={styles.copy}>
                <h3>{lesson.title}</h3>
                <small>
                  <Clock3 size={11} />
                  {lesson.duration}
                  {done && <span className={styles.done}>· Tamamlandı</span>}
                </small>
              </span>
              <ArrowUpRight size={17} />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
