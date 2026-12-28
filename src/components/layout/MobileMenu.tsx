"use client";

import { Link } from "@/i18n/Link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { mainNav, siteConfig } from "@/config/site";
import { useMessages } from "@/i18n/client";
import { LanguageLinks } from "./LanguageLinks";
import styles from "./MobileMenu.module.css";

type MobileMenuProps = {
  id: string;
  onNavigate: () => void;
};

export function MobileMenu({ id, onNavigate }: MobileMenuProps) {
  const text = useMessages("header");

  return (
    <nav id={id} className={styles.menu} aria-label={text.mobileNavigation}>
      {mainNav(text).map((item) => (
        <Link key={item.href} href={item.href} className={styles.item} onClick={onNavigate}>
          {item.label}
          <ArrowRight size={16} />
        </Link>
      ))}
      <ContactTrigger className={styles.item} onOpen={onNavigate}>
        {text.contact}
        <ArrowRight size={16} />
      </ContactTrigger>
      <a className={styles.item} href={siteConfig.appUrl}>
        {text.signIn}
        <ArrowUpRight size={16} />
      </a>
      <ContactTrigger
        title={text.mobileDemoTitle}
        className={buttonClassName({ className: styles.demo })}
        onOpen={onNavigate}
      >
        {text.demo}
      </ContactTrigger>
      <LanguageLinks className={styles.languages} />
    </nav>
  );
}
