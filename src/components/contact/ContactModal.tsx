"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useMessages } from "@/i18n/client";
import { ContactConfirmation } from "./ContactConfirmation";
import { ContactForm } from "./ContactForm";
import { type DemoRequest, submitDemoRequest } from "./useDemoRequest";
import styles from "./ContactModal.module.css";

type ContactModalProps = {
  title: string;
  request: DemoRequest;
  onChange: <K extends keyof DemoRequest>(key: K, value: DemoRequest[K]) => void;
  onClose: () => void;
};

export function ContactModal({ title, request, onChange, onClose }: ContactModalProps) {
  const text = useMessages("contact");
  const [status, setStatus] = useState<"form" | "sending" | "done">("form");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSubmit = async () => {
    setStatus("sending");
    setError(null);
    const result = await submitDemoRequest(request);
    if (result.ok) {
      setStatus("done");
    } else {
      setError(text.errors[result.error]);
      setStatus("form");
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className={styles.close} aria-label={text.close} onClick={onClose}>
          <X size={21} />
        </button>
        {status === "done" ? (
          <ContactConfirmation request={request} onClose={onClose} />
        ) : (
          <ContactForm
            title={title}
            request={request}
            onChange={onChange}
            onSubmit={handleSubmit}
            submitting={status === "sending"}
            error={error}
          />
        )}
      </section>
    </div>
  );
}
