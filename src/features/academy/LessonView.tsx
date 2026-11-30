"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleCheck, Clock3, Sparkles } from "lucide-react";
import { LessonArt } from "@/components/lesson-art/LessonArt";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { routes } from "@/config/site";
import type { Lesson } from "@/content/lessons";
import { padStep } from "@/lib/format";
import { LessonSidebar } from "./LessonSidebar";
import { useCompletedLessons } from "./useCompletedLessons";
import styles from "./LessonView.module.css";

type LessonViewProps = {
  lesson: Lesson;
  nextLesson: Lesson;
};

const CURRENT_STEP_ID = "lesson-current-step";

export function LessonView({ lesson, nextLesson }: LessonViewProps) {
  const [current, setCurrent] = useState(0);
  const { isCompleted, markCompleted } = useCompletedLessons();
  const completed = isCompleted(lesson.slug);
  const step = lesson.steps[current];
  const isLastStep = current === lesson.steps.length - 1;

  const selectStep = (index: number) => {
    setCurrent(index);
    document.getElementById(CURRENT_STEP_ID)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <Container className={styles.page}>
      <Link href={routes.academy} className={styles.back}>
        <ArrowLeft size={14} />
        Tüm rehberler
      </Link>
      <div className={styles.layout}>
        <LessonSidebar
          lesson={lesson}
          current={current}
          completed={completed}
          onSelect={selectStep}
        />
        <article>
          <Overline>
            <BookOpen size={13} />
            UYGULAMALI REHBER
            <span className={styles.duration}>
              <Clock3 size={12} />
              {lesson.duration}
            </span>
          </Overline>
          <h1 className={styles.title}>{lesson.title}</h1>
          <p className={styles.intro}>{lesson.description}</p>
          <LessonArt kind={lesson.art} context="lesson" />
          <div className={styles.step} id={CURRENT_STEP_ID} aria-live="polite">
            <span>ADIM {padStep(current)}</span>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
          </div>
          <div className={styles.tip}>
            <Sparkles size={21} />
            <div>
              <strong>İşi kolaylaştıran bir ipucu</strong>
              <p>{lesson.tip}</p>
            </div>
          </div>
          <div className={styles.actions}>
            <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
              Önceki adım
            </Button>
            {isLastStep ? (
              <Button onClick={() => markCompleted(lesson.slug)} disabled={completed}>
                <Check size={17} />
                {completed ? "Rehber tamamlandı" : "Rehberi tamamladım"}
              </Button>
            ) : (
              <Button onClick={() => setCurrent(current + 1)}>
                Sonraki adım
                <ArrowRight size={16} />
              </Button>
            )}
          </div>
          {completed && (
            <div className={styles.finished}>
              <CircleCheck size={24} />
              <div>
                <h3>Bir adım daha ileri gittiniz.</h3>
                <p>
                  Öğrendiklerinizi demo hesabınızda deneyebilir veya sıradaki rehbere geçebilirsiniz.
                </p>
              </div>
              <Link href={routes.lesson(nextLesson.slug)} className={styles.next}>
                Sıradaki rehber
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </article>
      </div>
    </Container>
  );
}
