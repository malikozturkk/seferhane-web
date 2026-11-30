"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "seferhane:completed-lessons";
const listeners = new Set<() => void>();

function readRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function parse(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

/** Tamamlanan rehberleri tarayıcıda saklar; tüm bileşenler aynı kaynağı dinler. */
export function useCompletedLessons() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  const completed = useMemo(() => parse(raw), [raw]);

  const markCompleted = useCallback((slug: string) => {
    const next = [...new Set([...parse(readRaw()), slug])];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Depolama kapalıysa ilerleme yalnızca bu oturumda görünmez; akış bozulmaz.
    }
    listeners.forEach((listener) => listener());
  }, []);

  const isCompleted = useCallback((slug: string) => completed.includes(slug), [completed]);

  return { completed, isCompleted, markCompleted };
}
