"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Overline } from "@/components/ui/Overline";
import type { DemoRequest } from "./useDemoRequest";
import styles from "./ContactModal.module.css";

type ContactConfirmationProps = {
  request: DemoRequest;
  onClose: () => void;
};

export function ContactConfirmation({ request, onClose }: ContactConfirmationProps) {
  return (
    <div className={styles.confirmation}>
      <span className={styles.confirmationIcon}>
        <Check size={28} />
      </span>
      <Overline className={styles.confirmationOverline}>TALEP ÖNİZLEMESİ</Overline>
      <h2 className={styles.title}>
        Tanışmaya hazırız,
        <br />
        {request.name.split(" ")[0]}.
      </h2>
      <p className={styles.confirmationText}>
        <strong>{request.company}</strong> için {request.fleet.toLocaleLowerCase("tr")} ölçeğinde bir
        demo talebi hazırladınız. Ekibimiz sizinle iletişime geçer, operasyonunuzu dinler ve şirketinize
        özel demo hesabınızı hazırlar.
      </p>
      <div className={styles.preview}>
        <span>İletişim e-postası</span>
        <strong>{request.email}</strong>
      </div>
      <p className={styles.disclaimer}>
        Bu bir tasarım önizlemesidir. Talebiniz gönderilmedi ve bilgileriniz saklanmadı.
      </p>
      <Button className={styles.confirmationButton} onClick={onClose}>
        Anladım, teşekkürler
        <Check size={16} />
      </Button>
    </div>
  );
}
