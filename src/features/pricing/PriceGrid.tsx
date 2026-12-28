import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { plans } from "@/content/pricing";
import { getMessages } from "@/i18n/server";
import { PriceCard } from "./PriceCard";
import styles from "./PriceGrid.module.css";

export async function PriceGrid() {
  const { pricing } = await getMessages();

  return (
    <>
      <Container as="section" className={styles.grid}>
        {plans.map((plan) => (
          <PriceCard key={plan.id} plan={plan} />
        ))}
      </Container>
      <Container className={styles.note}>
        <ShieldCheck size={15} />
        <span>{pricing.note}</span>
      </Container>
    </>
  );
}
