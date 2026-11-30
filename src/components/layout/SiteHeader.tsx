"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "@/components/brand/Brand";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { buttonClassName } from "@/components/ui/buttonStyles";
import { mainNav, routes, siteConfig } from "@/config/site";
import { cx } from "@/lib/format";
import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={styles.header}>
      <div className={styles.nav}>
        <Link href={routes.home} className={styles.home} aria-label="Seferhane ana sayfa">
          <Brand className={styles.brand} symbolClassName={styles.symbol} />
        </Link>
        <nav className={styles.links} aria-label="Web sitesi navigasyonu">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cx(styles.link, isActive(item.href) && styles.active)}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
              {item.tag && <span className={styles.tag}>{item.tag}</span>}
            </Link>
          ))}
          <ContactTrigger className={cx(styles.link, styles.contactLink)}>İletişim</ContactTrigger>
        </nav>
        <div className={styles.actions}>
          <a className={styles.login} href={siteConfig.appUrl}>
            Panele giriş
            <ArrowUpRight size={13} />
          </a>
          <ContactTrigger
            title="Seferhane’yi birlikte keşfedelim"
            className={buttonClassName({ size: "small" })}
          >
            Demo isteyin
            <ArrowRight size={14} />
          </ContactTrigger>
        </div>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="site-mobile-menu"
          aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {menuOpen && <MobileMenu id="site-mobile-menu" onNavigate={() => setMenuOpen(false)} />}
    </header>
  );
}
