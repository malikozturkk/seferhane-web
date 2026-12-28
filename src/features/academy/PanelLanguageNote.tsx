import { Languages } from "lucide-react";
import { getMessages } from "@/i18n/server";
import styles from "./PanelLanguageNote.module.css";

/** Panel ve görüntüler okuyucunun dilinde değilse bunu baştan söyler; Türkçe akademide görünmez. */
export async function PanelLanguageNote() {
  const { panelLanguageNote } = (await getMessages()).academy;
  if (!panelLanguageNote) return null;

  return (
    <p className={styles.note}>
      <Languages size={16} aria-hidden="true" />
      {panelLanguageNote}
    </p>
  );
}
