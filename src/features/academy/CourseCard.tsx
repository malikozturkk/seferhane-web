import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, Clock3 } from "lucide-react";
import { LessonArt } from "@/components/lesson-art/LessonArt";
import { routes } from "@/config/site";
import type { Lesson } from "@/content/lessons";
import styles from "./CourseCard.module.css";

type CourseCardProps = {
  lesson: Lesson;
  completed: boolean;
};

export function CourseCard({ lesson, completed }: CourseCardProps) {
  return (
    <Link href={routes.lesson(lesson.slug)} className={styles.card}>
      <div className={styles.artWrap}>
        <LessonArt kind={lesson.art} />
        <span className={styles.badge}>
          <BookOpen size={14} />
          UYGULAMALI REHBER
        </span>
        {completed && (
          <span className={styles.completed}>
            <Check size={13} />
            Tamamlandı
          </span>
        )}
      </div>
      <div className={styles.copy}>
        <span className={styles.meta}>
          {lesson.category}
          <i aria-hidden="true" />
          <Clock3 size={11} />
          {lesson.duration}
        </span>
        <h3 className={styles.title}>{lesson.title}</h3>
        <p className={styles.description}>{lesson.description}</p>
        <div className={styles.footer}>
          <span>Rehberi açın</span>
          <ArrowUpRight size={17} />
        </div>
      </div>
    </Link>
  );
}
