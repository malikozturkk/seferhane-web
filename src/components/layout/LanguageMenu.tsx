"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { useLocale, useMessages } from "@/i18n/client";
import { LanguageLinks } from "./LanguageLinks";
import styles from "./LanguageMenu.module.css";

/** Üst çubuktaki dil seçici. */
export function LanguageMenu() {
  const locale = useLocale();
  const text = useMessages("header");
  const listId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handlePointer = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("pointerdown", handlePointer);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("pointerdown", handlePointer);
    };
  }, [open]);

  return (
    <div ref={menuRef} className={styles.menu}>
      <button
        type="button"
        className={styles.trigger}
        aria-label={`${text.language}: ${locale.toUpperCase()}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={13} aria-hidden="true" />
        {locale.toUpperCase()}
        <ChevronDown size={11} aria-hidden="true" />
      </button>
      <div id={listId} hidden={!open}>
        <LanguageLinks className={styles.list} />
      </div>
    </div>
  );
}
