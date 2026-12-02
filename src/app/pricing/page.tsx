import type { Metadata } from "next";
import { CallToAction } from "@/components/call-to-action/CallToAction";
import { PageHero } from "@/components/page-hero/PageHero";
import { routes } from "@/config/site";
import { AddonsSection } from "@/features/pricing/AddonsSection";
import { BillingSwitch } from "@/features/pricing/BillingSwitch";
import { FaqSection } from "@/features/pricing/FaqSection";
import { PriceGrid } from "@/features/pricing/PriceGrid";
import { PricingProvider } from "@/features/pricing/PricingProvider";

export const metadata: Metadata = {
  title: "Fiyatlandırma",
};

export default function PricingPage() {
  return (
    <PricingProvider>
      <PageHero
        compact
        overline="ŞEFFAF FİYAT. ÖNGÖRÜLEBİLİR BÜYÜME."
        title={
          <>
            Operasyonunuza uygun.
            <br />
            <em>Büyümenize hazır.</em>
          </>
        }
        description={
          <>
            İhtiyacınız kadar kapasite. Birbirini tamamlayan paketler.
            <br />
            Şoförler için kullanıcı lisansı, müşteri portalı için ekstra ücret yok.
          </>
        }
      >
        <BillingSwitch />
      </PageHero>
      <PriceGrid />
      <AddonsSection />
      <FaqSection />
      <CallToAction
        contactTitle="Şirketinize uygun paketi bulalım"
        secondaryHref={routes.product}
        secondaryLabel="Ürünü inceleyin"
      />
    </PricingProvider>
  );
}
