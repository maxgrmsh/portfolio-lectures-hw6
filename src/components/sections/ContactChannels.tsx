"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";

// Канали зв’язку: пошта й LinkedIn (текст посилання і повна адреса).
const EMAIL = "hello@maxharmash.com";
const LINKEDIN = "linkedin.com/in/maxgrmsh";
const LINKEDIN_URL = "https://www.linkedin.com/in/maxgrmsh/";

type CopyState = "idle" | "copied" | "failed";

const COPY_LABEL: Record<CopyState, string> = {
  idle: "Скопіювати пошту",
  copied: "Скопійовано",
  failed: "Не вдалося скопіювати",
};

const linkStyle =
  "font-sans text-lead text-ink underline decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Канали зв'язку (id: contact-channels). Опис — docs/contact.md, розділ «Канали».
 * Клієнтська секція: стан кнопки й navigator.clipboard.
 * 375: мітка над адресою, кнопка на всю ширину; від 768: три колонки — мітка, адреса, кнопка або підпис.
 */
export function ContactChannels() {
  const [copy, setCopy] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copyEmail() {
    let next: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      next = "failed";
    }
    setCopy(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy("idle"), 2000);
  }

  return (
    <section id="contact-channels" aria-label="Канали зв'язку" className="flex scroll-mt-8 flex-col">
      <ul className="flex flex-col">
        <li className="grid gap-4 border-b-2 border-line py-6 md:grid-cols-12 md:items-center md:gap-6">
          <span className="font-mono text-label uppercase text-accent md:col-span-3">Пошта</span>
          <a href={`mailto:${EMAIL}`} className={`min-w-0 break-words md:col-span-5 ${linkStyle}`}>
            {EMAIL}
          </a>
          <div className="grid md:col-span-4 md:justify-self-end">
            <Button variant="secondary" size="md" onClick={copyEmail}>
              {COPY_LABEL[copy]}
            </Button>
            {/* Контейнер є завжди: скрінрідер оголосить текст, що з'явиться в ньому. */}
            <span role="status" className="sr-only">
              {copy === "idle" ? "" : COPY_LABEL[copy]}
            </span>
          </div>
        </li>
        <li className="grid gap-4 border-b-2 border-line py-6 md:grid-cols-12 md:items-center md:gap-6">
          <span className="font-mono text-label uppercase text-accent md:col-span-3">LinkedIn</span>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={`min-w-0 break-words md:col-span-5 ${linkStyle}`}>
            {LINKEDIN}
          </a>
          <p className="font-sans text-body text-ink-muted md:col-span-4 md:justify-self-end md:text-right">
            Відповідаю тут повільніше, ніж на пошту
          </p>
        </li>
      </ul>
    </section>
  );
}
