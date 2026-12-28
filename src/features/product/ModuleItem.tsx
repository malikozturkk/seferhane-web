import { Minus, Plus } from "lucide-react";
import type { ProductModule } from "@/content/modules";
import { useLocale, useMessages } from "@/i18n/client";
import styles from "./ModuleItem.module.css";

type ModuleItemProps = {
  module: ProductModule;
  expanded: boolean;
  onToggle: () => void;
};

export function ModuleItem({ module, expanded, onToggle }: ModuleItemProps) {
  const locale = useLocale();
  const text = useMessages("modules");
  const { name, description } = text.items[module.id];
  const Icon = module.icon;
  const detailId = `module-${module.id}`;

  return (
    <div className={styles.item}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls={detailId}
        onClick={onToggle}
      >
        <span className={styles.icon}>
          <Icon size={20} />
        </span>
        <div className={styles.copy}>
          <span>{text.groups[module.group].toLocaleUpperCase(locale)}</span>
          <h3>{name}</h3>
        </div>
        {expanded ? <Minus size={16} /> : <Plus size={16} />}
      </button>
      {expanded && (
        <div id={detailId} className={styles.detail}>
          <p>{description}</p>
          <span className={styles.phase}>{text.phases[module.phase]}</span>
        </div>
      )}
    </div>
  );
}
