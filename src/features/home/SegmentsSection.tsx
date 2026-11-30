import { Route, Truck, UsersRound, Workflow } from "lucide-react";
import { Container } from "@/components/ui/Container";
import styles from "./SegmentsSection.module.css";

const segments = [
  { icon: Truck, label: "Öz mal filolar" },
  { icon: UsersRound, label: "Kurumsal filolar" },
  { icon: Route, label: "Uluslararası taşımacılar" },
  { icon: Workflow, label: "Dağıtım & 3PL filoları" },
];

export function SegmentsSection() {
  return (
    <Container as="section" className={styles.segments}>
      <p className={styles.intro}>
        Filonuzun büyüklüğü değişir.
        <br />
        <strong>Kontrol sizde kalır.</strong>
      </p>
      {segments.map(({ icon: Icon, label }) => (
        <div key={label} className={styles.segment}>
          <Icon size={20} />
          <span>{label}</span>
        </div>
      ))}
    </Container>
  );
}
