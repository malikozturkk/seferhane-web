"use client";

import { lessons } from "@/content/lessons";
import { useCompletedLessons } from "./useCompletedLessons";

export function AcademyProgress() {
  const { completed } = useCompletedLessons();
  return completed.length
    ? `${completed.length} / ${lessons.length} rehberi tamamladınız.`
    : "Kuruluma 7 dakikalık ilk rehberle başlayın.";
}
