"use client";

import { useState } from "react";
import { FilterTabs, type FilterTabOption } from "@/components/ui/FilterTabs";
import { moduleGroups, productModules, type ModuleGroup } from "@/content/modules";
import { capitalizeTr } from "@/lib/format";
import { ModuleItem } from "./ModuleItem";
import styles from "./ModuleExplorer.module.css";

type GroupFilter = ModuleGroup | "all";

const filterOptions: FilterTabOption<GroupFilter>[] = [
  { value: "all", label: "Tüm modüller" },
  ...moduleGroups.map((group) => ({ value: group, label: capitalizeTr(group) })),
];

export function ModuleExplorer() {
  const [group, setGroup] = useState<GroupFilter>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const visibleModules = productModules.filter((module) => group === "all" || module.group === group);

  return (
    <>
      <FilterTabs label="Modül grupları" options={filterOptions} value={group} onChange={setGroup} />
      <div className={styles.grid}>
        {visibleModules.map((module) => (
          <ModuleItem
            key={module.id}
            module={module}
            expanded={expanded === module.id}
            onToggle={() => setExpanded(expanded === module.id ? null : module.id)}
          />
        ))}
      </div>
    </>
  );
}
