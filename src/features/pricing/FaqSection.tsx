"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { Container } from "@/components/ui/Container";
import { FormattedText } from "@/components/ui/FormattedText";
import { Overline } from "@/components/ui/Overline";
import { textLinkClassName } from "@/components/ui/TextLink";
import { useMessages } from "@/i18n/client";
import styles from "./FaqSection.module.css";

export function FaqSection() {
  const { faq: text } = useMessages("pricing");
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Container as="section" className={styles.faq}>
      <div>
        <Overline>{text.overline}</Overline>
        <h2 className={styles.title}>{text.title}</h2>
        <p className={styles.intro}>
          <FormattedText>{text.intro}</FormattedText>
        </p>
        <ContactTrigger className={textLinkClassName()}>
          {text.action}
          <ArrowUpRight size={16} />
        </ContactTrigger>
      </div>
      <div>
        {text.items.map((faq, index) => {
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
