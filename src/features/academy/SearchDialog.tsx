"use client";

import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import { routes } from "@/config/site";
import type { SearchEntry } from "@/content/academy/search";
import { useLocale, useMessages } from "@/i18n/client";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/Link";
import { localePath } from "@/i18n/routing";
import { cx, fill } from "@/lib/format";
import { prepareIndex, searchGuides } from "./searchGuides";
import styles from "./SearchDialog.module.css";

type Index = ReturnType<typeof prepareIndex>;

const loading = new Map<Locale, Promise<Index>>();

/** Dilin dizini ilk aramada bir kez indirilir. */
function loadIndex(locale: Locale) {
  const started = loading.get(locale);
  if (started) return started;

  const index = fetch(localePath(locale, routes.academySearch))
    .then((response) => {
      if (!response.ok) throw new Error(`Arama dizini alınamadı (${response.status})`);
      return response.json() as Promise<SearchEntry[]>;
    })
    .then(prepareIndex)
    .catch((error: unknown) => {
      loading.delete(locale);
      throw error;
    });
  loading.set(locale, index);
  return index;
}

type SearchDialogProps = { open: boolean; onOpen: () => void; onClose: () => void };

export function SearchDialog({ open, onOpen, onClose }: SearchDialogProps) {
  const locale = useLocale();
  const { search: text } = useMessages("guides");
  const router = useRouter();
  const listId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<Index>();
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const deferredQuery = useDeferredValue(query);
  const hits = useMemo(() => (index ? searchGuides(index, deferredQuery) : []), [index, deferredQuery]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      onOpen();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!open) {
      dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    let current = true;
    loadIndex(locale).then(
      (loaded) => current && setIndex(loaded),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [open, locale]);

  const search = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  const handleKey = (event: React.KeyboardEvent) => {
    if (!hits.length) return;
    if (event.key === "ArrowDown") setActive((active + 1) % hits.length);
    else if (event.key === "ArrowUp") setActive((active - 1 + hits.length) % hits.length);
    else if (event.key === "Enter") {
      router.push(localePath(locale, hits[active].href));
      onClose();
    } else return;
    event.preventDefault();
  };

  const typed = query.trim().length > 0;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={text.label}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className={styles.panel}>
        <div className={styles.field}>
          <Search size={18} aria-hidden="true" />
          <input
            // Pencere açılınca yazmaya hemen başlanır.
            autoFocus
            type="text"
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-controls={listId}
            aria-activedescendant={hits.length ? `${listId}-${active}` : undefined}
            aria-label={text.label}
            placeholder={text.trigger}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => search(event.target.value)}
            onKeyDown={handleKey}
          />
          <button type="button" className={styles.close} onClick={onClose} aria-label={text.close}>
            <X size={18} />
          </button>
        </div>

        <div id={listId} role="listbox" aria-label={text.results} className={styles.results}>
          {hits.map((hit, i) => (
            <Link
              key={hit.href}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              tabIndex={-1}
              href={hit.href}
              className={cx(styles.hit, i === active && styles.activeHit)}
              // Duran fare klavyeyle yapılan seçimi bozmasın: yalnızca hareket sayılır.
              onMouseMove={() => setActive(i)}
              onClick={onClose}
            >
              <span className={styles.hitText}>
                <strong>{hit.title}</strong>
                <span>{hit.detail}</span>
              </span>
              <span className={styles.category}>{hit.category}</span>
              <CornerDownLeft size={14} className={styles.enter} aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div aria-live="polite">
          {failed && !index && <p className={styles.empty}>{text.failed}</p>}
          {typed && index && !hits.length && query === deferredQuery && (
            <p className={styles.empty}>{fill(text.empty, { query })}</p>
          )}
        </div>

        {!typed && (
          <div className={styles.suggestions}>
            <span>{text.popular}</span>
            {text.suggestions.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => search(suggestion)}>
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
