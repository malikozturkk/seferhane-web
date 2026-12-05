import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { starterAddons } from "@/content/pricing";
import { AddonPicker } from "./AddonPicker";
import { CapacityStrip } from "./CapacityStrip";
import { PriceList } from "./PriceList";
import styles from "./AddonsSection.module.css";

export function AddonsSection() {
  return (
    <Container as="section" className={styles.section}>
      <SectionHeading
        compact
        overline="PAKETİNİZ SİZİNLE BÜYÜSÜN."
        title="Daha fazlasına hazır olduğunuzda."
        description={
          <>
            Profesyonel paketinize eklentileri seçin.
            <br />
            Yukarıdaki aylık toplam anında güncellensin.
          </>
        }
      />
      <AddonPicker />
      <CapacityStrip
        icon={Sparkles}
        title="Başlangıç paketini mi kullanıyorsunuz?"
        actionLabel="Eklentileri konuşalım"
        contactTitle="Başlangıç paketime eklenti ekleyelim"
      >
        <PriceList items={starterAddons} /> — her ikisi de Profesyonel pakette dahildir.
      </CapacityStrip>
    </Container>
  );
}
