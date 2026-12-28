import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter } from "next/font/google";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteConfig } from "@/config/site";
import { ClientMessages } from "@/i18n/ClientMessages";
import { localeCodes } from "@/i18n/config";
import { getLocale, getMessages } from "@/i18n/server";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
});

export const generateStaticParams = () => localeCodes.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getMessages();
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: site.title,
      template: `%s · ${siteConfig.name}`,
    },
    description: site.description,
  };
}

export const viewport: Viewport = {
  themeColor: "#168368",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await getLocale()} className={`${inter.variable} ${dmSans.variable}`}>
      <body>
        <ClientMessages namespaces={["header", "contact"]}>
          <ContactProvider>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </ContactProvider>
        </ClientMessages>
      </body>
    </html>
  );
}
