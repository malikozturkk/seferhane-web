import {
  Compass,
  Globe,
  Handshake,
  LifeBuoy,
  ListChecks,
  Route,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { routes } from "@/config/site";
import { getAcademy } from "@/content/academy";
import { Link } from "@/i18n/Link";
import { getLocale } from "@/i18n/server";
import styles from "./CategoryGrid.module.css";

const icons: Record<string, LucideIcon> = {
  "getting-started": Compass,
  setup: SlidersHorizontal,
  operations: Route,
  compliance: ShieldCheck,
  fleet: Truck,
  customers: Handshake,
  finance: Wallet,
  management: ListChecks,
  portal: Globe,
  account: LifeBuoy,
};

export async function CategoryGrid() {
  const { categories } = getAcademy(await getLocale());

  return (
    <div className={styles.grid}>
      {categories.map((category) => {
        const Icon = icons[category.id];
        return (
          <section key={category.id} id={category.id} className={styles.category}>
            <div className={styles.head}>
              <span className={styles.icon}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </div>
            <ul>
              {category.guides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={routes.guide(guide.slug)}>{guide.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
