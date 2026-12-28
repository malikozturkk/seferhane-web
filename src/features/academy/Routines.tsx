import { routes } from "@/config/site";
import { getAcademy } from "@/content/academy";
import { Link } from "@/i18n/Link";
import { getLocale } from "@/i18n/server";
import styles from "./Routines.module.css";

export async function Routines() {
  const { getGuide, routines } = getAcademy(await getLocale());

  return (
    <div className={styles.routines}>
      {routines.map((routine) => (
        <section key={routine.title}>
          <h3>{routine.title}</h3>
          <p>{routine.description}</p>
          <ul>
            {routine.slugs.flatMap((slug) => getGuide(slug) ?? []).map((guide) => (
              <li key={guide.slug}>
                <Link href={routes.guide(guide.slug)}>
                  <strong>{guide.title}</strong>
                  <span>{guide.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
