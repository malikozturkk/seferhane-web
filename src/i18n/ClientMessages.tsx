import type { ReactNode } from "react";
import { I18nProvider } from "./client";
import type { Messages } from "./messages";
import { getLocale, getMessages } from "./server";

type ClientMessagesProps = {
  /** İçerideki istemci bileşenlerinin kullandığı bölümler; tarayıcıya yalnızca bunlar gider. */
  namespaces: (keyof Messages)[];
  children: ReactNode;
};

export async function ClientMessages({ namespaces, children }: ClientMessagesProps) {
  const messages = await getMessages();
  const picked: Partial<Messages> = Object.fromEntries(namespaces.map((name) => [name, messages[name]]));

  return (
    <I18nProvider locale={await getLocale()} messages={picked}>
      {children}
    </I18nProvider>
  );
}
