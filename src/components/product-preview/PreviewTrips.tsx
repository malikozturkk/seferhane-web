import { ArrowRight } from "lucide-react";
import { cx } from "@/lib/format";
import { previewTrips, type PreviewText } from "./previewContent";
import styles from "./PreviewTrips.module.css";

type PreviewTripsProps = { text: PreviewText["trips"]; cities: PreviewText["cities"] };

export function PreviewTrips({ text, cities }: PreviewTripsProps) {
  return (
    <>
      <div className={styles.heading}>
        <strong>{text.title}</strong>
        <span>
          {text.all}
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
              {cities[trip.from]}
              <ArrowRight size={8} />
              {cities[trip.to]}
            </span>
            <b className={cx(styles.status, trip.status === "loading" && styles.amber)}>{text.statuses[trip.status]}</b>
          </div>
        ))}
      </div>
    </>
  );
}
