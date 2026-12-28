import { ArrowLeft, ArrowRight, ChevronRight, ClipboardCheck, ListChecks, MapPin, PackageCheck, Target, Users } from "lucide-react";
import { routes } from "@/config/site";
import { getAcademy, guidesUpdatedAt, readingMinutes, type PlacedGuide } from "@/content/academy";
import { Link } from "@/i18n/Link";
import { getLocale, getMessages } from "@/i18n/server";
import { fill, formatDate } from "@/lib/format";
import { CompleteGuide } from "./CompleteGuide";
import { GuideBlocks } from "./GuideBlocks";
import { GuideToc } from "./GuideToc";
import { PanelLanguageNote } from "./PanelLanguageNote";
import { RichText } from "./RichText";
import styles from "./GuideArticle.module.css";

export async function GuideArticle({ guide }: { guide: PlacedGuide }) {
  const locale = await getLocale();
  const { article: text } = (await getMessages()).academy;
  const { getNeighbours, getRelated, packageNotes } = getAcademy(locale);
  const { previous, next } = getNeighbours(guide.slug);
  const related = getRelated(guide);

  return (
    <>
      <article className={styles.article}>
        <nav aria-label={text.breadcrumb}>
          <ol className={styles.breadcrumb}>
            <li>
              <Link href={routes.academy}>{text.academy}</Link>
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
            {fill(text.readingTime, { minutes: readingMinutes(guide) })} <span aria-hidden="true">·</span>{" "}
            {fill(text.updated, { date: formatDate(guidesUpdatedAt, locale) })}
          </p>
          <PanelLanguageNote />
        </header>

        <section className={styles.summary} aria-label={text.summary}>
          <div className={styles.purpose}>
            <h2>
              <Target size={16} aria-hidden="true" />
              {text.purpose}
            </h2>
            <p>{guide.purpose}</p>
          </div>
          <div className={styles.when}>
            <h2>
              <ListChecks size={16} aria-hidden="true" />
              {text.when}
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
                {text.who}
              </h2>
              <p>{guide.who}</p>
            </div>
            <div>
              <h2>
                <MapPin size={16} aria-hidden="true" />
                {text.place}
              </h2>
              <p>{guide.place}</p>
            </div>
            {guide.plan && (
              <div>
                <h2>
                  <PackageCheck size={16} aria-hidden="true" />
                  {text.plan}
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
              {text.before}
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
            <GuideBlocks blocks={section.blocks} text={text} />
          </section>
        ))}

        <footer className={styles.footer}>
          <CompleteGuide slug={guide.slug} />

          <nav className={styles.neighbours} aria-label={text.neighbours}>
            {previous && (
              <Link href={routes.guide(previous.slug)} rel="prev">
                <span>
                  <ArrowLeft size={14} aria-hidden="true" />
                  {text.previous}
                </span>
                {previous.title}
              </Link>
            )}
            {next && (
              <Link href={routes.guide(next.slug)} rel="next" className={styles.next}>
                <span>
                  {text.next}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                {next.title}
              </Link>
            )}
          </nav>

          {related.length > 0 && (
            <section className={styles.related}>
              <h2>{text.related}</h2>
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
