import { ArrowRight, Check, FileCheck2, Truck } from "lucide-react";
import { BrandSymbol } from "@/components/brand/BrandSymbol";
import { cx } from "@/lib/format";
import styles from "./LessonArt.module.css";

export type LessonArtKind = "planning" | "documents" | "profit" | "operations" | "settings" | "portal";

type LessonArtProps = {
  kind?: LessonArtKind;
  /** Kullanıldığı yere göre iç ölçek: kart, ana sayfa vitrini veya rehber sayfası. */
  context?: "card" | "teaser" | "lesson";
  className?: string;
};

const tones: Record<LessonArtKind, string> = {
  planning: styles.tonePlanning,
  documents: styles.toneDocuments,
  profit: styles.toneProfit,
  operations: styles.toneOperations,
  settings: styles.toneSettings,
  portal: styles.tonePortal,
};

const financeBars = [28, 46, 34, 68, 51, 87, 73];
const team = ["MK", "RB", "GE"];

export function LessonArt({ kind = "planning", context = "card", className }: LessonArtProps) {
  return (
    <div className={cx(styles.art, tones[kind], styles[context], className)} aria-hidden="true">
      <div className={styles.grid} />
      {kind === "documents" && (
        <div className={styles.document}>
          <FileCheck2 size={33} />
          <span>BELGE KONTROLÜ</span>
          <strong>Her şey yerinde.</strong>
          <i>
            <Check size={12} />
            Onaylandı
          </i>
        </div>
      )}
      {kind === "profit" && (
        <div className={styles.finance}>
          <span>SEFER KÂRLILIĞI</span>
          <strong>₺6.300</strong>
          <div>
            {financeBars.map((height, index) => (
              <i key={index} style={{ height }} />
            ))}
          </div>
        </div>
      )}
      {kind === "operations" && (
        <div className={styles.phone}>
          <span />
          <Check size={26} />
          <strong>POD dosyada.</strong>
          <p>WhatsApp fotoğrafı → sefer dosyası</p>
          <i />
        </div>
      )}
      {kind === "settings" && (
        <div className={styles.team}>
          {team.map((initials) => (
            <span key={initials}>{initials}</span>
          ))}
          <strong>Birlikte, daha güçlü.</strong>
          <small>Ekibiniz · Roller · Yetkiler</small>
        </div>
      )}
      {kind === "portal" && (
        <div className={styles.portal}>
          <BrandSymbol className={styles.portalSymbol} />
          <span>
            <Check size={14} />
            İş ortağı alanı
          </span>
          <strong>Aynı sayfadayız.</strong>
        </div>
      )}
      {kind === "planning" && (
        <div className={styles.planningCard}>
          <div className={styles.vehicle}>
            <Truck size={17} />
            34 ABC 123<span>Müsait</span>
          </div>
          <div className={styles.trip}>
            İstanbul
            <ArrowRight size={16} />
            Ankara
            <small>
              SEFER PLANLANDI
              <Check size={11} />
            </small>
          </div>
          <div className={styles.vehicle}>
            <Truck size={17} />
            16 SR 902<span>Yolda</span>
          </div>
        </div>
      )}
    </div>
  );
}
