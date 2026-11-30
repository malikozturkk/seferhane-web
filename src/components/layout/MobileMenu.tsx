"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { mainNav, siteConfig } from "@/config/site";
import styles from "./MobileMenu.module.css";

type MobileMenuProps = {
  id: string;
  onNavigate: () => void;
};

export function MobileMenu({ id, onNavigate }: MobileMenuProps) {
  return (
    <nav id={id} className={styles.menu} aria-label="Mobil menü">
      {mainNav.map((item) => (
        <Link key={item.href} href={item.href} className={styles.item} onClick={onNavigate}>
          {item.label}
          <ArrowRight size={16} />
        </Link>
      ))}
      <ContactTrigger className={styles.item} onOpen={onNavigate}>
        İletişim
        <ArrowRight size={16} />
      </ContactTrigger>
      <a className={styles.item} href={siteConfig.appUrl}>
        Panele giriş
        <ArrowUpRight size={16} />
      </a>
      <ContactTrigger
        title="Demo görüşmesi planlayın"
        className={buttonClassName({ className: styles.demo })}
        onOpen={onNavigate}
      >
        Demo isteyin
      </ContactTrigger>
    </nav>
  );
}
