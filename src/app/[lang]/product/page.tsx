import type { Metadata } from "next";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { CallToAction } from "@/components/call-to-action/CallToAction";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { PageHero } from "@/components/page-hero/PageHero";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/config/site";
import { productModules } from "@/content/modules";
import { ModuleExplorer } from "@/features/product/ModuleExplorer";
import { ProductNote } from "@/features/product/ProductNote";
import { ProductShowcase } from "@/features/product/ProductShowcase";
import { ClientMessages } from "@/i18n/ClientMessages";
import { pageMetadata } from "@/i18n/metadata";
import { getMessages } from "@/i18n/server";
import { fill } from "@/lib/format";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const { product } = await getMessages();
  return pageMetadata({ path: routes.product, title: product.metaTitle });
}

export default async function ProductPage() {
  const { product } = await getMessages();

  return (
    <ClientMessages namespaces={["product", "modules", "preview"]}>
      <PageHero
        overline={product.overline}
        title={<FormattedText>{product.title}</FormattedText>}
        description={<FormattedText>{fill(product.description, { count: productModules.length })}</FormattedText>}
      >
        <div className={styles.heroAction}>
          <ContactTrigger title={product.contactTitle} className={buttonClassName()}>
            {product.demo}
            <ArrowUpRight size={16} />
          </ContactTrigger>
        </div>
      </PageHero>
      <ProductShowcase />
      <Container as="section" section id="moduller">
        <SectionHeading
          overline={product.catalogue.overline}
          title={<FormattedText>{product.catalogue.title}</FormattedText>}
          description={product.catalogue.description}
        />
        <ModuleExplorer />
      </Container>
      <ProductNote icon={Sparkles} title={product.core.title}>
        {product.core.text}
      </ProductNote>
      <ProductNote icon={ShieldCheck} title={product.scope.title}>
        {product.scope.text}
      </ProductNote>
      <CallToAction
        contactTitle={product.contactTitle}
        secondaryHref={routes.pricing}
        secondaryLabel={product.secondaryAction}
      />
    </ClientMessages>
  );
}
