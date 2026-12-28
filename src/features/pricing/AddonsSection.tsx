import { Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getMessages } from "@/i18n/server";
import { AddonPicker } from "./AddonPicker";
import { CapacityStrip } from "./CapacityStrip";
import { StarterAddonPrices } from "./StarterAddonPrices";
import styles from "./AddonsSection.module.css";

export async function AddonsSection() {
  const { addons, starterAddons } = (await getMessages()).pricing;

  return (
    <Container as="section" className={styles.section}>
      <SectionHeading
        compact
        overline={addons.overline}
        title={addons.title}
        description={<FormattedText>{addons.description}</FormattedText>}
      />
      <AddonPicker />
      <CapacityStrip
        icon={Sparkles}
        title={starterAddons.title}
        actionLabel={starterAddons.action}
        contactTitle={starterAddons.contactTitle}
      >
        <StarterAddonPrices /> {starterAddons.note}
      </CapacityStrip>
    </Container>
  );
}
