import type { Metadata } from "next";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { CallToAction } from "@/components/call-to-action/CallToAction";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { PageHero } from "@/components/page-hero/PageHero";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/config/site";
import { productModules } from "@/content/modules";
import { ModuleExplorer } from "@/features/product/ModuleExplorer";
import { ProductNote } from "@/features/product/ProductNote";
import { ProductShowcase } from "@/features/product/ProductShowcase";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Ürün",
};

const CONTACT_TITLE = "Şirketinize uygun çözümü konuşalım";

export default function ProductPage() {
  return (
    <>
      <PageHero
        overline="BİR YAZILIMDAN FAZLASI. BİR ÇALIŞMA ŞEKLİ."
        title={
          <>
            Operasyonunuzun
            <br />
            <em>ortak çalışma merkezi.</em>
          </>
        }
        description={
          <>
            {productModules.length} bağlı modül. Ofis ekibiniz ve müşterileriniz.
            <br />
            Seferin ilk planından son evrakına kadar aynı sayfada.
          </>
        }
      >
        <div className={styles.heroAction}>
          <ContactTrigger title={CONTACT_TITLE} className={buttonClassName()}>
            Demo isteyin
            <ArrowUpRight size={16} />
          </ContactTrigger>
        </div>
      </PageHero>
      <ProductShowcase contactTitle={CONTACT_TITLE} />
      <Container as="section" section id="moduller">
        <SectionHeading
          overline="TÜM OPERASYONUNUZ İÇİN"
          title={
            <>
              İhtiyacınız olan parçalar.
              <br />
              Birbirinden kopmadan.
            </>
          }
          description="Temel operasyonla başlayın. Ticari, uyum, dış dünya ve analitik yetenekleriyle büyüyün."
        />
        <ModuleExplorer />
      </Container>
      <ProductNote icon={Sparkles} title="Çekirdek pakette hazır gelen güçler.">
        WhatsApp’tan gelen bilgiyle sefer kapanışı (yakıt, km, avans mutabakatı) · Süre kural motoru ve
        30/15/7 gün uyarıları · Atamada uygunluk & çakışma kontrolü · Magic-link ile müşteriden belge
        toplama ve teklif onayı · Otomatik görev üretimi · Cari hesaplar ve vade uyarıları · Araç bazlı
        dönemsel maliyetler · Excel/CSV içe-dışa aktarma · Aktivite ve denetim kaydı.
      </ProductNote>
      <ProductNote icon={ShieldCheck} title="Ne yaptığımız kadar, ne yapmadığımız da net.">
        Seferhane fatura hazırlığını yapar; fatura kesmez, muhasebe defteri tutmaz. GPS takibi, rota
        optimizasyonu veya depo yönetimi değildir; taşeron (alt yüklenici) yönetimi kapsam dışıdır.
        Şoförler uygulama kullanmaz; bilgi WhatsApp’tan gelir, ofis panele işler. Seferhane,
        operasyonunuzun birbirine bağlanan çalışma merkezidir.
      </ProductNote>
      <CallToAction
        contactTitle={CONTACT_TITLE}
        secondaryHref={routes.pricing}
        secondaryLabel="Paketleri inceleyin"
      />
    </>
  );
}
