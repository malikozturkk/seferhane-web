import type { ComponentProps } from "react";
import { Link } from "@/i18n/Link";
import { buttonClassName, type ButtonStyleProps } from "./buttonStyles";

type ButtonProps = ComponentProps<"button"> & ButtonStyleProps;

export function Button({
  variant,
  size,
  block,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, block, className })}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyleProps;

export function ButtonLink({ variant, size, block, className, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClassName({ variant, size, block, className })} {...props} />
  );
}
