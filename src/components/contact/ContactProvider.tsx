"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { ContactModal } from "./ContactModal";
import { useDemoRequest } from "./useDemoRequest";

export const DEFAULT_CONTACT_TITLE = "Birlikte doğru çözümü bulalım";

type ContactContextValue = {
  openContact: (title?: string) => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string | null>(null);
  /** Her açılışta modalı sıfırdan başlatmak için kullanılır. */
  const [session, setSession] = useState(0);
  /** Talep bilgileri modal kapansa da korunur. */
  const demoRequest = useDemoRequest();

  const openContact = useCallback((nextTitle = DEFAULT_CONTACT_TITLE) => {
    setTitle(nextTitle);
    setSession((value) => value + 1);
  }, []);

  const value = useMemo(() => ({ openContact }), [openContact]);

  return (
    <ContactContext.Provider value={value}>
      {children}
      {title && (
        <ContactModal
          key={session}
          title={title}
          request={demoRequest.request}
          onChange={demoRequest.update}
          onClose={() => setTitle(null)}
        />
      )}
    </ContactContext.Provider>
  );
}

export function useContact() {
  const context = useContext(ContactContext);
  if (!context) throw new Error("useContact, ContactProvider içinde kullanılmalıdır.");
  return context;
}
