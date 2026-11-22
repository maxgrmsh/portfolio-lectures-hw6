"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/Button/Button";
import { Modal } from "@/components/Modal/Modal";
import portrait from "@/assets/home/portrait.jpg";
import { ContactForm } from "./ContactForm";

const OpenContext = createContext<(() => void) | null>(null);

/** Функція, що відкриває вікно заявки. Працює всередині `ContactDialogProvider` (він стоїть у layout). */
export function useContactDialog() {
  return useContext(OpenContext);
}

/**
 * Вікно заявки для всього сайту: та сама форма, що на головній і на /contact,
 * з власним префіксом `id` полів («dialog»), тож на сторінці з формою `id` не повторюються.
 */
export function ContactDialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);

  return (
    <OpenContext.Provider value={show}>
      {children}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Розкажіть про задачу"
        description="Можна без готового ТЗ: опишіть, який процес з'їдає час і скільки людей у ньому."
        media={
          <Image src={portrait} alt="" sizes="48px" className="size-12 shrink-0 rounded-card object-cover" />
        }
      >
        <ContactForm idPrefix="dialog" />
      </Modal>
    </OpenContext.Provider>
  );
}

export interface ContactDialogButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** Кнопка системи, що відкриває вікно заявки. */
export function ContactDialogButton({ children, variant = "primary", size = "lg" }: ContactDialogButtonProps) {
  const open = useContactDialog();
  return (
    <Button variant={variant} size={size} onClick={open ?? undefined}>
      {children}
    </Button>
  );
}
