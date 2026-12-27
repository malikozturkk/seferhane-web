import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, ClipboardCheck, ListChecks, MapPin, PackageCheck, Target, Users } from "lucide-react";
import { routes } from "@/config/site";
import {
  getNeighbours,
  getRelated,
  guidesUpdatedAt,
  packageNotes,
  readingMinutes,
  type PlacedGuide,
} from "@/content/academy";
import { CompleteGuide } from "./CompleteGuide";
import { GuideBlocks } from "./GuideBlocks";
import { GuideToc } from "./GuideToc";
import { RichText } from "./RichText";
import styles from "./GuideArticle.module.css";

export function GuideArticle({ guide }: { guide: PlacedGuide }) {
  const { previous, next } = getNeighbours(guide.slug);
  const related = getRelated(guide);

  return (
    <>
      <article className={styles.article}>
        <nav aria-label="Konum">
          <ol className={styles.breadcrumb}>
            <li>
              <Link href={routes.academy}>Akademi</Link>
              <ChevronRight size={13} aria-hidden="true" />
            </li>
            <li>
              <Link href={`${routes.academy}#${guide.category.id}`}>{guide.category.title}</Link>
            </li>
          </ol>
        </nav>

        <header>
          <h1 className={styles.title}>{guide.title}</h1>
          <p className={styles.description}>{guide.description}</p>
          <p className={styles.meta}>
            {readingMinutes(guide)} dakikalık okuma <span aria-hidden="true">·</span> Güncelleme: {guidesUpdatedAt}
          </p>
        </header>

        <section className={styles.summary} aria-label="Kısaca">
          <div className={styles.purpose}>
            <h2>
              <Target size={16} aria-hidden="true" />
              Ne işe yarar?
            </h2>
            <p>{guide.purpose}</p>
          </div>
          <div className={styles.when}>
            <h2>
              <ListChecks size={16} aria-hidden="true" />
              Hangi işlemler için gerekli?
            </h2>
            <ul>
              {guide.when.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.facts}>
            <div>
              <h2>
                <Users size={16} aria-hidden="true" />
                Kimler kullanır?
              </h2>
              <p>{guide.who}</p>
            </div>
            <div>
              <h2>
                <MapPin size={16} aria-hidden="true" />
                Panelde nerede?
              </h2>
              <p>{guide.place}</p>
            </div>
            {guide.plan && (
              <div>
                <h2>
                  <PackageCheck size={16} aria-hidden="true" />
                  Hangi pakette?
                </h2>
                <p>{packageNotes[guide.plan]}</p>
              </div>
            )}
          </div>
        </section>

        {guide.before && (
          <section className={styles.before}>
            <h2>
              <ClipboardCheck size={17} aria-hidden="true" />
              Başlamadan önce
            </h2>
            <ul>
              {guide.before.map((item) => (
                <li key={item}>
                  <RichText>{item}</RichText>
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.sections.map((section) => (
          <section key={section.id} className={styles.section}>
            <h2 id={section.id}>{section.title}</h2>
            <GuideBlocks blocks={section.blocks} />
          </section>
        ))}

        <footer className={styles.footer}>
          <CompleteGuide slug={guide.slug} />

          <nav className={styles.neighbours} aria-label="Sıradaki rehberler">
            {previous && (
              <Link href={routes.guide(previous.slug)} rel="prev">
                <span>
                  <ArrowLeft size={14} aria-hidden="true" />
                  Önceki
                </span>
                {previous.title}
              </Link>
            )}
            {next && (
              <Link href={routes.guide(next.slug)} rel="next" className={styles.next}>
                <span>
                  Sıradaki
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                {next.title}
              </Link>
            )}
          </nav>

          {related.length > 0 && (
            <section className={styles.related}>
              <h2>İlgili rehberler</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={routes.guide(item.slug)}>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </footer>
      </article>
      <GuideToc sections={guide.sections.map(({ id, title }) => ({ id, title }))} />
    </>
  );
}
