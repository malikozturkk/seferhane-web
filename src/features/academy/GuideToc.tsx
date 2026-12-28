"use client";

import { useEffect, useState } from "react";
import { useMessages } from "@/i18n/client";
import { cx } from "@/lib/format";
import styles from "./GuideToc.module.css";

type GuideTocProps = { sections: { id: string; title: string }[] };

/** Sağdaki "Bu sayfada" listesi; okunan bölümü işaretler. */
export function GuideToc({ sections }: GuideTocProps) {
  const { toc } = useMessages("guides");
  const [active, setActive] = useState<string | undefined>(sections[0]?.id);

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160);
      setActive((atEnd ? sections.at(-1) : (passed.at(-1) ?? sections[0]))?.id);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <nav className={styles.toc} aria-label={toc}>
      <p className={styles.title}>{toc}</p>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={cx(styles.link, section.id === active && styles.active)}
              aria-current={section.id === active ? "location" : undefined}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
