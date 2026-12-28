import { Route, Truck, UsersRound, Workflow } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { getMessages } from "@/i18n/server";
import styles from "./SegmentsSection.module.css";

const segments = [
  { icon: Truck, id: "owned" },
  { icon: UsersRound, id: "corporate" },
  { icon: Route, id: "international" },
  { icon: Workflow, id: "distribution" },
] as const;

export async function SegmentsSection() {
  const { segments: text } = (await getMessages()).home;

  return (
    <Container as="section" className={styles.segments}>
      <p className={styles.intro}>
        <FormattedText>{text.intro}</FormattedText>
      </p>
      {segments.map(({ icon: Icon, id }) => (
        <div key={id} className={styles.segment}>
          <Icon size={20} />
          <span>{text[id]}</span>
        </div>
      ))}
    </Container>
  );
}
