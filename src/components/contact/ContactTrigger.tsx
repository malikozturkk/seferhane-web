"use client";

import type { ReactNode } from "react";
import { useContact } from "./ContactProvider";

type ContactTriggerProps = {
  /** Modal başlığı; boş bırakılırsa varsayılan başlık kullanılır. */
  title?: string;
  className?: string;
  children: ReactNode;
  onOpen?: () => void;
};

export function ContactTrigger({ title, className, children, onOpen }: ContactTriggerProps) {
  const { openContact } = useContact();
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        onOpen?.();
        openContact(title);
      }}
    >
      {children}
    </button>
  );
}
