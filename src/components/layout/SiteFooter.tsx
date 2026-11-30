import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand/Brand";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { routes } from "@/config/site";
import { firstLesson } from "@/content/lessons";
import styles from "./SiteFooter.module.css";

const footerColumns = [
  {
    title: "ÜRÜN",
    links: [
      { label: "Tüm özellikler", href: routes.product },
      { label: "Sefer planlama", href: routes.product },
      { label: "Sefer kapanışı & WhatsApp akışı", href: routes.product },
      { label: "Müşteri portalı", href: routes.product },
    ],
  },
  {
    title: "KAYNAKLAR",
    links: [
      { label: "Seferhane Akademi", href: routes.academy },
      { label: "Fiyatlandırma", href: routes.pricing },
      { label: "Kurulum rehberi", href: routes.lesson(firstLesson.slug) },
    ],
  },
];

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.about}>
            <Brand inverse className={styles.brand} />
            <p>
              Her sefer planlı.
              <br />
              Her detay yerinde.
            </p>
            <span>Sefer planından kâra kadar.</span>
          </div>
          {footerColumns.map((column) => (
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
            <h4 className={styles.columnTitle}>BİRLİKTE BAŞLAYALIM</h4>
            <p>
              Operasyonunuzu konuşalım.
              <br />
              Doğru çözümü birlikte bulalım.
            </p>
            <ContactTrigger className={styles.contactButton}>
              Bize ulaşın
              <ArrowUpRight size={16} />
            </ContactTrigger>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© {year} Seferhane. Lojistiğin çalışma merkezi.</span>
          <span className={styles.locale}>
            Türkçe <span className={styles.localeDot} aria-hidden="true" />
            Türkiye için tasarlandı.
          </span>
        </div>
        <p className={styles.note}>
          Tasarım önizlemesi · Veriler ve fiyatlar ürün planındaki örneklerdir. Demo formu gerçek bir
          talep göndermez.
        </p>
      </div>
    </footer>
  );
}
