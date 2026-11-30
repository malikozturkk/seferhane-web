"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FilterTabs, type FilterTabOption } from "@/components/ui/FilterTabs";
import { Overline } from "@/components/ui/Overline";
import { lessonCategories, lessons, type LessonCategory } from "@/content/lessons";
import { CourseCard } from "./CourseCard";
import { useCompletedLessons } from "./useCompletedLessons";
import styles from "./LessonLibrary.module.css";

type CategoryFilter = LessonCategory | "Tümü";

const categoryOptions: FilterTabOption<CategoryFilter>[] = [
  { value: "Tümü", label: "Tümü" },
  ...lessonCategories.map((category) => ({ value: category, label: category })),
];

export function LessonLibrary() {
  const [category, setCategory] = useState<CategoryFilter>("Tümü");
  const [query, setQuery] = useState("");
  const { isCompleted } = useCompletedLessons();

  const normalizedQuery = query.toLocaleLowerCase("tr");
  const filtered = lessons.filter(
    (lesson) =>
      (category === "Tümü" || lesson.category === category) &&
      `${lesson.title} ${lesson.description}`.toLocaleLowerCase("tr").includes(normalizedQuery),
  );

  const reset = () => {
    setQuery("");
    setCategory("Tümü");
  };

  return (
    <Container as="section" className={styles.library}>
      <div className={styles.heading}>
        <div>
          <Overline>BİLGİ, İŞİNİZİ KOLAYLAŞTIRSIN.</Overline>
          <h2 className={styles.title}>Ne öğrenmek istersiniz?</h2>
        </div>
        <label className={styles.search}>
          <Search size={17} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rehberlerde arayın..."
            aria-label="Akademi rehberlerinde ara"
          />
          {query && (
            <button type="button" aria-label="Aramayı temizle" onClick={() => setQuery("")}>
              <X size={14} />
            </button>
          )}
        </label>
      </div>
      <FilterTabs label="Rehber kategorileri" options={categoryOptions} value={category} onChange={setCategory} />
      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((lesson) => (
            <CourseCard key={lesson.slug} lesson={lesson} completed={isCompleted(lesson.slug)} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <Search size={30} />
          <h3>Bu aramada bir rehber bulamadık.</h3>
          <p>Farklı bir kelime deneyin veya tüm rehberleri görüntüleyin.</p>
          <Button variant="outline" onClick={reset}>
            Aramayı temizleyin
          </Button>
        </div>
      )}
    </Container>
  );
}
