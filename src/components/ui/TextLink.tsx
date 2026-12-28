import type { ComponentProps } from "react";
import { Link } from "@/i18n/Link";
import { cx } from "@/lib/format";
import styles from "./TextLink.module.css";

export const textLinkClassName = (className?: string) => cx(styles.textLink, className);

export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link className={textLinkClassName(className)} {...props} />;
}
