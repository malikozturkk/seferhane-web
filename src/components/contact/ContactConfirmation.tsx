"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Overline } from "@/components/ui/Overline";
import type { DemoRequest } from "./useDemoRequest";
import styles from "./ContactModal.module.css";
import { formatPhone } from "@/lib/phone";

type ContactConfirmationProps = {
  request: DemoRequest;
  onClose: () => void;
};

export function ContactConfirmation({ request, onClose }: ContactConfirmationProps) {
  const firstName = request.name.trim().split(" ")[0] || "";
  return (
    <div className={styles.confirmation}>
      <span className={styles.confirmationIcon}>
        <Check size={28} />
      </span>
      <Overline className={styles.confirmationOverline}>TALEBİNİZ ALINDI</Overline>
      <h2 className={styles.title}>
        Teşekkürler{firstName ? "," : "."}
        {firstName && (
          <>
            <br />
            {firstName}.
          </>
        )}
      </h2>
      <p className={styles.confirmationText}>
        <strong>{request.company}</strong> için talebiniz ekibimize ulaştı. En kısa sürede
        bu numaradan veya e-postanızdan sizinle iletişime geçeceğiz, operasyonunuzu dinleyip
        şirketinize özel demo hesabınızı hazırlayacağız.
      </p>
      <div className={styles.preview}>
        <span>İletişim bilgileriniz</span>
        <strong>{request.email}</strong>
        <strong>{formatPhone(request.phone)}</strong>
      </div>
      <Button className={styles.confirmationButton} onClick={onClose}>
        Harika, teşekkürler
        <Check size={16} />
      </Button>
    </div>
  );
}
