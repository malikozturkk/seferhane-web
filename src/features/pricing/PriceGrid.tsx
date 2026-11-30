import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { plans } from "@/content/pricing";
import { PriceCard } from "./PriceCard";
import styles from "./PriceGrid.module.css";

export function PriceGrid() {
  return (
    <>
      <Container as="section" className={styles.grid}>
        {plans.map((plan) => (
          <PriceCard key={plan.id} plan={plan} />
        ))}
      </Container>
      <Container className={styles.note}>
        <ShieldCheck size={15} />
        <span>
          Tüm paketlerde sınırsız şoför kaydı ve müşteri portalı kullanıcısı. Fiyatlar KDV hariç, örnek
          ürün planı fiyatlarıdır.
        </span>
      </Container>
    </>
  );
}
