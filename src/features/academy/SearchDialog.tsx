"use client";

import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import { routes } from "@/config/site";
import type { SearchEntry } from "@/content/academy/search";
import { cx } from "@/lib/format";
import { prepareIndex, searchGuides } from "./searchGuides";
import styles from "./SearchDialog.module.css";

type Index = ReturnType<typeof prepareIndex>;

const suggestions = ["sefer oluştur", "belge yenileme", "fatura", "kullanıcı davet", "avans", "teklif"];

let loading: Promise<Index> | undefined;

/** Dizin ilk aramada bir kez indirilir. */
function loadIndex() {
  loading ??= fetch(routes.academySearch)
    .then((response) => {
      if (!response.ok) throw new Error(`Arama dizini alınamadı (${response.status})`);
      return response.json() as Promise<SearchEntry[]>;
    })
    .then(prepareIndex)
    .catch((error: unknown) => {
      loading = undefined;
      throw error;
    });
  return loading;
}

type SearchDialogProps = { open: boolean; onOpen: () => void; onClose: () => void };

export function SearchDialog({ open, onOpen, onClose }: SearchDialogProps) {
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
    loadIndex().then(
      (loaded) => current && setIndex(loaded),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [open]);

  const search = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  const handleKey = (event: React.KeyboardEvent) => {
    if (!hits.length) return;
    if (event.key === "ArrowDown") setActive((active + 1) % hits.length);
    else if (event.key === "ArrowUp") setActive((active - 1 + hits.length) % hits.length);
    else if (event.key === "Enter") {
      router.push(hits[active].href);
      onClose();
    } else return;
    event.preventDefault();
  };

  const typed = query.trim().length > 0;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Rehberlerde ara"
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
            aria-label="Rehberlerde ara"
            placeholder="Ne yapmak istiyorsunuz?"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => search(event.target.value)}
            onKeyDown={handleKey}
          />
          <button type="button" className={styles.close} onClick={onClose} aria-label="Aramayı kapat">
            <X size={18} />
          </button>
        </div>

        <div id={listId} role="listbox" aria-label="Arama sonuçları" className={styles.results}>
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
          {failed && !index && (
            <p className={styles.empty}>Arama şu an açılamadı. Sayfayı yenileyip yeniden deneyin.</p>
          )}
          {typed && index && !hits.length && query === deferredQuery && (
            <p className={styles.empty}>
              “{query}” için rehber bulunamadı. Daha kısa bir sözcük deneyin; örneğin “belge” ya da “araç”.
            </p>
          )}
        </div>

        {!typed && (
          <div className={styles.suggestions}>
            <span>Sık arananlar</span>
            {suggestions.map((suggestion) => (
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
