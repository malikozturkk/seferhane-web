import { cx } from "@/lib/format";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "quiet" | "outline" | "lime" | "darkOutline";
export type ButtonSize = "default" | "small";

export type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  className?: string;
};

export function buttonClassName({
  variant = "primary",
  size = "default",
  block = false,
  className,
}: ButtonStyleProps = {}) {
  return cx(
    styles.button,
    styles[variant],
    size === "small" && styles.small,
    block && styles.block,
    className,
  );
}
