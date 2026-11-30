"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { Container } from "@/components/ui/Container";
import { Overline } from "@/components/ui/Overline";
import { textLinkClassName } from "@/components/ui/TextLink";
import { faqs } from "@/content/pricing";
import styles from "./FaqSection.module.css";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Container as="section" className={styles.faq}>
      <div>
        <Overline>AKLINIZDA SORU KALMASIN.</Overline>
        <h2 className={styles.title}>İşin detayları.</h2>
        <p className={styles.intro}>
          Başka bir sorunuz mu var?
          <br />
          Konuşmaktan memnun oluruz.
        </p>
        <ContactTrigger className={textLinkClassName()}>
          Bize ulaşın
          <ArrowUpRight size={16} />
        </ContactTrigger>
      </div>
      <div>
        {faqs.map((faq, index) => {
          const isOpen = open === index;
          const answerId = `faq-answer-${index}`;
          return (
            <div key={faq.question} className={styles.item}>
              <button
                type="button"
                className={styles.question}
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                {faq.question}
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {isOpen && (
                <p id={answerId} className={styles.answer}>
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </Container>
  );
}
