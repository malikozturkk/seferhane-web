import { getAcademy } from "@/content/academy";
import { GuideMenu } from "@/features/academy/GuideMenu";
import { getLocale } from "@/i18n/server";
import styles from "./layout.module.css";

export default async function GuidesLayout({ children }: LayoutProps<"/[lang]/academy">) {
  return (
    <div className={styles.guides}>
      <GuideMenu categories={getAcademy(await getLocale()).nav} />
      {children}
    </div>
  );
}
