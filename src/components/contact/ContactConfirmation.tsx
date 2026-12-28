"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormattedText } from "@/components/ui/FormattedText";
import { Overline } from "@/components/ui/Overline";
import { useMessages } from "@/i18n/client";
import { fill } from "@/lib/format";
import { formatPhone } from "@/lib/phone";
import type { DemoRequest } from "./useDemoRequest";
import styles from "./ContactModal.module.css";

type ContactConfirmationProps = {
  request: DemoRequest;
  onClose: () => void;
};

export function ContactConfirmation({ request, onClose }: ContactConfirmationProps) {
  const { confirmation: text } = useMessages("contact");
  const firstName = request.name.trim().split(" ")[0] || "";

  return (
    <div className={styles.confirmation}>
      <span className={styles.confirmationIcon}>
        <Check size={28} />
      </span>
      <Overline className={styles.confirmationOverline}>{text.overline}</Overline>
      <h2 className={styles.title}>
        <FormattedText>{firstName ? fill(text.titleWithName, { name: firstName }) : text.title}</FormattedText>
      </h2>
      <p className={styles.confirmationText}>
        <FormattedText>{fill(text.text, { company: request.company })}</FormattedText>
      </p>
      <div className={styles.preview}>
        <span>{text.details}</span>
        <strong>{request.email}</strong>
        <strong>{formatPhone(request.phone)}</strong>
      </div>
      <Button className={styles.confirmationButton} onClick={onClose}>
        {text.done}
        <Check size={16} />
      </Button>
    </div>
  );
}
