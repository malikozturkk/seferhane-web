import { ClientMessages } from "@/i18n/ClientMessages";

export default function AcademyLayout({ children }: LayoutProps<"/[lang]/academy">) {
  return <ClientMessages namespaces={["guides"]}>{children}</ClientMessages>;
}
