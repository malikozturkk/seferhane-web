"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/** Eski adı korunuyor; önceki akademide işaretlenen rehberler kaybolmasın. */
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

/** Tamamlanan rehberleri tarayıcıda saklar; bütün bileşenler aynı kaynağı dinler. */
export function useCompletedGuides() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  const completed = useMemo(() => new Set(parse(raw)), [raw]);

  const toggle = useCallback((slug: string) => {
    const next = new Set(parse(readRaw()));
    if (!next.delete(slug)) next.add(slug);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      // Depolama kapalıysa işaret saklanmaz; rehber okunmaya devam eder.
    }
    listeners.forEach((listener) => listener());
  }, []);

  return { completed, toggle };
}
