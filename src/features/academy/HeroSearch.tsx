"use client";

import { useCallback, useState } from "react";
import { Search } from "lucide-react";
import { useMessages } from "@/i18n/client";
import { SearchDialog } from "./SearchDialog";
import styles from "./HeroSearch.module.css";

export function HeroSearch() {
  const { search: text } = useMessages("guides");
  const [open, setOpen] = useState(false);
  const openSearch = useCallback(() => setOpen(true), []);
  const closeSearch = useCallback(() => setOpen(false), []);

  return (
    <>
      <button type="button" className={styles.trigger} aria-haspopup="dialog" onClick={openSearch}>
        <Search size={19} aria-hidden="true" />
        <span>{text.trigger}</span>
        <kbd className={styles.shortcut}>⌘K</kbd>
      </button>
      <SearchDialog open={open} onOpen={openSearch} onClose={closeSearch} />
    </>
  );
}
