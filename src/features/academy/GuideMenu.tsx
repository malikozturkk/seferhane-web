"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { Check, ChevronDown, List, Search, X } from "lucide-react";
import { routes } from "@/config/site";
import type { NavCategory } from "@/content/academy";
import { useMessages } from "@/i18n/client";
import { Link } from "@/i18n/Link";
import { cx } from "@/lib/format";
import { SearchDialog } from "./SearchDialog";
import { useCompletedGuides } from "./useCompletedGuides";
import styles from "./GuideMenu.module.css";

type GuideTreeProps = { categories: NavCategory[]; current: string | null; onNavigate?: () => void };

function GuideTree({ categories, current, onNavigate }: GuideTreeProps) {
  const { menu: text } = useMessages("guides");
  const { completed } = useCompletedGuides();
  const currentCategory = categories.find((category) => category.guides.some((guide) => guide.slug === current))?.id;
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const [seen, setSeen] = useState(currentCategory);

  // Başka kategoriye geçilince ağaç yalnızca o kategoriyi açık gösterir.
  if (seen !== currentCategory) {
    setSeen(currentCategory);
    setToggled({});
  }

  return (
    <ul className={styles.tree}>
      {categories.map((category) => {
        const open = toggled[category.id] ?? category.id === currentCategory;
        const listId = `menu-${category.id}`;
        return (
          <li key={category.id}>
            <button
              type="button"
              className={cx(styles.category, category.id === currentCategory && styles.currentCategory)}
              aria-expanded={open}
              aria-controls={listId}
              onClick={() => setToggled((state) => ({ ...state, [category.id]: !open }))}
            >
              {category.title}
              <ChevronDown size={15} className={cx(styles.chevron, open && styles.opened)} aria-hidden="true" />
            </button>
            <ul id={listId} hidden={!open} className={styles.guides}>
              {category.guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={routes.guide(guide.slug)}
                    className={cx(styles.guide, guide.slug === current && styles.currentGuide)}
                    aria-current={guide.slug === current ? "page" : undefined}
                    onClick={onNavigate}
                  >
                    <span>{guide.title}</span>
                    {completed.has(guide.slug) && <Check size={13} aria-label={text.completed} />}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

export function GuideMenu({ categories }: { categories: NavCategory[] }) {
  const { menu: text } = useMessages("guides");
  const current = useSelectedLayoutSegment();
  const [searching, setSearching] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const openSearch = useCallback(() => {
    setMenuOpen(false);
    setSearching(true);
  }, []);
  const closeSearch = useCallback(() => setSearching(false), []);
  const closeMenu = () => setMenuOpen(false);

  const currentTitle = categories.flatMap((category) => category.guides).find((guide) => guide.slug === current)?.title;

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (menuOpen && !drawer.open) drawer.showModal();
    if (!menuOpen) drawer.close();
  }, [menuOpen]);

  // Açık rehber ağacın görünen kısmında kalsın; sayfanın kendisi kaymaz.
  useEffect(() => {
    const aside = asideRef.current;
    const link = aside?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!aside || !link) return;
    const top = link.getBoundingClientRect().top - aside.getBoundingClientRect().top;
    if (top < 70 || top > aside.clientHeight - 60) aside.scrollTop += top - aside.clientHeight / 3;
  }, [current]);

  return (
    <>
      <aside ref={asideRef} className={styles.aside}>
        <div className={styles.searchArea}>
          <button type="button" className={styles.search} aria-haspopup="dialog" onClick={openSearch}>
            <Search size={16} aria-hidden="true" />
            <span>{text.search}</span>
            <kbd>⌘K</kbd>
          </button>
        </div>
        <nav aria-label={text.guides}>
          <GuideTree categories={categories} current={current} />
        </nav>
      </aside>

      <div className={styles.bar}>
        <button type="button" className={styles.barMenu} aria-haspopup="dialog" onClick={() => setMenuOpen(true)}>
          <List size={18} aria-hidden="true" />
          <span>{currentTitle ?? text.guides}</span>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        <button type="button" className={styles.barSearch} aria-label={text.search} aria-haspopup="dialog" onClick={openSearch}>
          <Search size={18} />
        </button>
      </div>

      <dialog
        ref={drawerRef}
        className={styles.drawer}
        aria-label={text.guides}
        onClose={closeMenu}
        onClick={(event) => event.target === event.currentTarget && closeMenu()}
      >
        <div className={styles.drawerPanel}>
          <div className={styles.drawerHead}>
            <Link href={routes.academy} onClick={closeMenu}>
              {text.academy}
            </Link>
            <button type="button" aria-label={text.close} onClick={closeMenu}>
              <X size={20} />
            </button>
          </div>
          <nav aria-label={text.guides}>
            <GuideTree categories={categories} current={current} onNavigate={closeMenu} />
          </nav>
        </div>
      </dialog>

      <SearchDialog open={searching} onOpen={openSearch} onClose={closeSearch} />
    </>
  );
}
