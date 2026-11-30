import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/format";
import styles from "./Container.module.css";

type ContainerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Standart bölüm dikey boşluğunu uygular. */
  section?: boolean;
  size?: "default" | "narrow";
};

export function Container({
  as: Component = "div",
  children,
  className,
  section = false,
  size = "default",
}: ContainerProps) {
  return (
    <Component
      className={cx(
        styles.container,
        size === "narrow" && styles.narrow,
        section && styles.section,
        className,
      )}
    >
      {children}
    </Component>
  );
}
