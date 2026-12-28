"use client";

import type { ComponentProps } from "react";
import NextLink from "next/link";
import { useLocale } from "./client";
import { localePath } from "./routing";

export type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

/** Site içi bağlantı: `routes` adresini açık olan dilin adresine çevirir. */
export function Link({ href, ...props }: LinkProps) {
  return <NextLink href={localePath(useLocale(), href)} {...props} />;
}
