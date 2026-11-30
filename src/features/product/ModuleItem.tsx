import { Minus, Plus } from "lucide-react";
import type { ProductModule } from "@/content/modules";
import styles from "./ModuleItem.module.css";

type ModuleItemProps = {
  module: ProductModule;
  expanded: boolean;
  onToggle: () => void;
};

export function ModuleItem({ module, expanded, onToggle }: ModuleItemProps) {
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
          <span>{module.group}</span>
          <h3>{module.name}</h3>
        </div>
        {expanded ? <Minus size={16} /> : <Plus size={16} />}
      </button>
      {expanded && (
        <div id={detailId} className={styles.detail}>
          <p>{module.description}</p>
          <span className={styles.phase}>{module.phase === "MVP" ? "Temel sürüm · MVP" : module.phase}</span>
        </div>
      )}
    </div>
  );
}
