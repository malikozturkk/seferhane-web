import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero/PageHero";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { FormattedText } from "@/components/ui/FormattedText";
import { routes } from "@/config/site";
import { Link } from "@/i18n/Link";
import { getMessages } from "@/i18n/server";

export default async function NotFound() {
  const { notFound: text } = await getMessages();

  return (
    <PageHero
      overline={text.overline}
      title={<FormattedText>{text.title}</FormattedText>}
      description={<FormattedText>{text.description}</FormattedText>}
    >
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
        <Link href={routes.home} className={buttonClassName()}>
          {text.home}
          <ArrowRight size={16} />
        </Link>
        <Link href={routes.product} className={buttonClassName({ variant: "outline" })}>
          {text.product}
        </Link>
      </div>
    </PageHero>
  );
}
