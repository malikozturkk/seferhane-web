import type { ReactNode } from "react";
import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import { getShot } from "@/content/academy/getShot";
import type { Block } from "@/content/academy/types";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { cx, fill } from "@/lib/format";
import { RichText } from "./RichText";
import { Shot } from "./Shot";
import styles from "./GuideBlocks.module.css";

type ArticleText = Messages["academy"]["article"];

const calloutIcons = { tip: Lightbulb, info: Info, warning: TriangleAlert };

type CalloutProps = { tone: keyof typeof calloutIcons; label: string; children: string };

function Callout({ tone, label, children }: CalloutProps) {
  const Icon = calloutIcons[tone];
  return (
    <aside className={cx(styles.callout, styles[tone])}>
      <Icon size={18} aria-hidden="true" />
      <p>
        <span className={styles.calloutLabel}>{label}: </span>
        <RichText>{children}</RichText>
      </p>
    </aside>
  );
}

type BlockViewProps = { block: Block; locale: Locale; text: ArticleText };

function BlockView({ block, locale, text }: BlockViewProps): ReactNode {
  if ("p" in block) {
    return (
      <p>
        <RichText>{block.p}</RichText>
      </p>
    );
  }
  if ("steps" in block || "legend" in block) {
    const items = "steps" in block ? block.steps : block.legend;
    return (
      <ol className={"steps" in block ? styles.steps : styles.legend}>
        {items.map((item) => (
          <li key={item}>
            <div>
              <RichText>{item}</RichText>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if ("list" in block) {
    return (
      <ul className={styles.list}>
        {block.list.map((item) => (
          <li key={item}>
            <RichText>{item}</RichText>
          </li>
        ))}
      </ul>
    );
  }
  if ("shot" in block) return <Shot image={getShot(locale, block.shot)} alt={block.alt} />;
  if ("phones" in block) {
    return (
      <div className={styles.phones}>
        {block.phones.map((phone) => (
          <Shot key={phone.shot} image={getShot(locale, phone.shot)} alt={phone.alt} />
        ))}
      </div>
    );
  }
  if ("tip" in block) return <Callout tone="tip" label={text.tip}>{block.tip}</Callout>;
  if ("info" in block) return <Callout tone="info" label={text.info}>{block.info}</Callout>;
  if ("warning" in block) return <Callout tone="warning" label={text.warning}>{block.warning}</Callout>;

  const { head, rows } = block.table;
  const label = fill(text.table, { columns: head.filter(Boolean).join(", ") });
  return (
    <div className={styles.tableScroll} tabIndex={0} role="group" aria-label={label}>
      <table className={cx(styles.table, head.length > 3 && styles.wide)}>
        <thead>
          <tr>
            {head.map((cell, i) => (
              <th key={i} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    <RichText>{cell}</RichText>
                  </th>
                ) : (
                  <td key={i}>
                    <RichText>{cell}</RichText>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type GuideBlocksProps = { blocks: Block[]; locale: Locale; text: ArticleText };

export function GuideBlocks({ blocks, locale, text }: GuideBlocksProps) {
  return (
    <div className={styles.blocks}>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} locale={locale} text={text} />
      ))}
    </div>
  );
}
