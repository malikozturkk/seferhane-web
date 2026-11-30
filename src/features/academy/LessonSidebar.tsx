import { Check } from "lucide-react";
import { Overline } from "@/components/ui/Overline";
import type { Lesson } from "@/content/lessons";
import { cx, padStep } from "@/lib/format";
import styles from "./LessonSidebar.module.css";

type LessonSidebarProps = {
  lesson: Lesson;
  current: number;
  completed: boolean;
  onSelect: (index: number) => void;
};

export function LessonSidebar({ lesson, current, completed, onSelect }: LessonSidebarProps) {
  const progress = completed ? 100 : ((current + 1) / lesson.steps.length) * 100;

  return (
    <aside className={styles.sidebar}>
      <Overline className={styles.overline}>{lesson.category}</Overline>
      <h3 className={styles.heading}>BU REHBERDE</h3>
      <ol>
        {lesson.steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              className={cx(styles.step, index === current && styles.active)}
              aria-current={index === current ? "step" : undefined}
              onClick={() => onSelect(index)}
            >
              <span>{index < current ? <Check size={12} /> : padStep(index)}</span>
              {step.title}
            </button>
          </li>
        ))}
      </ol>
      <div className={styles.progress}>
        <span>
          İlerleme
          <b>{completed ? "Tamamlandı" : `${current + 1} / ${lesson.steps.length}`}</b>
        </span>
        <div
          className={styles.bar}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </aside>
  );
}
