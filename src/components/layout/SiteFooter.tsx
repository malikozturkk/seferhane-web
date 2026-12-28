import { Link } from "@/i18n/Link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand/Brand";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { FormattedText } from "@/components/ui/FormattedText";
import { routes } from "@/config/site";
import type { Messages } from "@/i18n/messages";
import { getMessages } from "@/i18n/server";
import { fill } from "@/lib/format";
import { LanguageLinks } from "./LanguageLinks";
import styles from "./SiteFooter.module.css";

const footerColumns = (text: Messages["footer"]) => [
  {
    title: text.product,
    links: [
      { label: text.allFeatures, href: routes.product },
      { label: text.modules, href: `${routes.product}#moduller` },
      { label: text.preview, href: `${routes.product}#onizleme` },
      { label: text.pricing, href: routes.pricing },
    ],
  },
  {
    title: text.resources,
    links: [
      { label: text.academy, href: routes.academy },
      { label: text.setupGuide, href: routes.guide("step-by-step-setup") },
    ],
  },
];

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const { footer: text } = await getMessages();
  const year = await currentYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.about}>
            <Brand inverse className={styles.brand} />
            <p>
              <FormattedText>{text.slogan}</FormattedText>
            </p>
            <span>{text.note}</span>
          </div>
          {footerColumns(text).map((column) => (
            <div key={column.title}>
              <h4 className={styles.columnTitle}>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link className={styles.link} href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className={styles.contact}>
            <h4 className={styles.columnTitle}>{text.contactTitle}</h4>
            <p>
              <FormattedText>{text.contactText}</FormattedText>
            </p>
            <ContactTrigger className={styles.contactButton}>
              {text.contactAction}
              <ArrowUpRight size={16} />
            </ContactTrigger>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>{fill(text.copyright, { year })}</span>
          <div className={styles.locale}>
            <LanguageLinks className={styles.languages} />
            <span className={styles.localeDot} aria-hidden="true" />
            {text.madeFor}
          </div>
        </div>
      </div>
    </footer>
  );
}
