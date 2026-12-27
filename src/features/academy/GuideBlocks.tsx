import type { ReactNode } from "react";
import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import type { Block } from "@/content/academy/types";
import { cx } from "@/lib/format";
import { RichText } from "./RichText";
import { Shot } from "./Shot";
import styles from "./GuideBlocks.module.css";

const callouts = {
  tip: { label: "İpucu", icon: Lightbulb },
  info: { label: "Bilgi", icon: Info },
  warning: { label: "Dikkat", icon: TriangleAlert },
};

function Callout({ tone, children }: { tone: keyof typeof callouts; children: string }) {
  const { label, icon: Icon } = callouts[tone];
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

function BlockView({ block }: { block: Block }): ReactNode {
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
  if ("shot" in block) return <Shot name={block.shot} alt={block.alt} />;
  if ("phones" in block) {
    return (
      <div className={styles.phones}>
        {block.phones.map((phone) => (
          <Shot key={phone.shot} name={phone.shot} alt={phone.alt} />
        ))}
      </div>
    );
  }
  if ("tip" in block) return <Callout tone="tip">{block.tip}</Callout>;
  if ("info" in block) return <Callout tone="info">{block.info}</Callout>;
  if ("warning" in block) return <Callout tone="warning">{block.warning}</Callout>;

  const { head, rows } = block.table;
  return (
    <div className={styles.tableScroll} tabIndex={0} role="group" aria-label={`Tablo: ${head.filter(Boolean).join(", ")}`}>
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

export function GuideBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className={styles.blocks}>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
}
