import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter } from "next/font/google";
import { ContactProvider } from "@/components/contact/ContactProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteConfig } from "@/config/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Seferhane · Lojistik Operasyon Yönetimi",
    template: "%s · Seferhane",
  },
  description: siteConfig.description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: siteConfig.name,
    url: "./",
  },
};

export const viewport: Viewport = {
  themeColor: "#168368",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${inter.variable} ${dmSans.variable}`}>
      <body>
        <ContactProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </ContactProvider>
      </body>
    </html>
  );
}
