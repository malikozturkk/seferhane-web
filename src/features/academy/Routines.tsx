import Link from "next/link";
import { routes } from "@/config/site";
import { getGuide, routines } from "@/content/academy";
import styles from "./Routines.module.css";

export function Routines() {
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
