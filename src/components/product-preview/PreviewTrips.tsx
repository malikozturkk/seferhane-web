import { ArrowRight } from "lucide-react";
import { cx } from "@/lib/format";
import { previewTrips } from "./previewContent";
import styles from "./PreviewTrips.module.css";

export function PreviewTrips() {
  return (
    <>
      <div className={styles.heading}>
        <strong>Güncel seferler</strong>
        <span>
          Tümünü gör
          <ArrowRight size={9} />
        </span>
      </div>
      <div>
        {previewTrips.map((trip) => (
          <div key={trip.number} className={styles.row}>
            <span className={styles.avatar}>{trip.customer[0]}</span>
            <p className={styles.trip}>
              <strong>SFR-2026-{trip.number}</strong>
              <small>{trip.customer}</small>
            </p>
            <span className={styles.route}>
              {trip.from}
              <ArrowRight size={8} />
              {trip.to}
            </span>
            <b className={cx(styles.status, trip.status === "Yüklemede" && styles.amber)}>{trip.status}</b>
          </div>
        ))}
      </div>
    </>
  );
}
