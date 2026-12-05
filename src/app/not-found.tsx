import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero/PageHero";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { routes } from "@/config/site";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      overline="404 · SAYFA BULUNAMADI"
      title={
        <>
          Bu sefer
          <br />
          <em>yanlış adrese çıktı.</em>
        </>
      }
      description={
        <>
          Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.
          <br />
          Ana sayfadan devam edebilir ya da ürünü inceleyebilirsiniz.
        </>
      }
    >
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
        <Link href={routes.home} className={buttonClassName()}>
          Ana sayfa
          <ArrowRight size={16} />
        </Link>
        <Link href={routes.product} className={buttonClassName({ variant: "outline" })}>
          Ürünü inceleyin
        </Link>
      </div>
    </PageHero>
  );
}
