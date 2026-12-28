import type { Metadata } from "next";
import { CallToAction } from "@/components/call-to-action/CallToAction";
import { PageHero } from "@/components/page-hero/PageHero";
import { FormattedText } from "@/components/ui/FormattedText";
import { routes } from "@/config/site";
import { AddonsSection } from "@/features/pricing/AddonsSection";
import { BillingSwitch } from "@/features/pricing/BillingSwitch";
import { FaqSection } from "@/features/pricing/FaqSection";
import { PriceGrid } from "@/features/pricing/PriceGrid";
import { PricingProvider } from "@/features/pricing/PricingProvider";
import { ClientMessages } from "@/i18n/ClientMessages";
import { pageMetadata } from "@/i18n/metadata";
import { getMessages } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { pricing } = await getMessages();
  return pageMetadata({ path: routes.pricing, title: pricing.metaTitle });
}

export default async function PricingPage() {
  const { pricing } = await getMessages();

  return (
    <ClientMessages namespaces={["pricing"]}>
      <PricingProvider>
        <PageHero
          compact
          overline={pricing.overline}
          title={<FormattedText>{pricing.title}</FormattedText>}
          description={<FormattedText>{pricing.description}</FormattedText>}
        >
          <BillingSwitch />
        </PageHero>
        <PriceGrid />
        <AddonsSection />
        <FaqSection />
        <CallToAction
          contactTitle={pricing.contactTitle}
          secondaryHref={routes.product}
          secondaryLabel={pricing.secondaryAction}
        />
      </PricingProvider>
    </ClientMessages>
  );
}
