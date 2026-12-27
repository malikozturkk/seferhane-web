import { guideNav } from "@/content/academy";
import { GuideMenu } from "@/features/academy/GuideMenu";
import styles from "./layout.module.css";

export default function GuidesLayout({ children }: LayoutProps<"/academy">) {
  return (
    <div className={styles.guides}>
      <GuideMenu categories={guideNav} />
      {children}
    </div>
  );
}
