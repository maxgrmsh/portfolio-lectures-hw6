import Link from "next/link";
import { ContactForm } from "./ContactForm";

// Стиль посилання в тексті: той самий, що в ContactChannels, розмір — як у рядка про час відповіді.
const linkStyle =
  "underline decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Секція «Заявка» (id: contact). Опис — docs/homepage.md, розділ «Заявка».
 * Номер секції `index` — за порядком на сторінці (на головній «05»).
 * Уся секція — картка з рамкою ink. 375 і 768: одна колонка, форма під заголовком;
 * 1024 і 1440: заголовок ліворуч, форма праворуч.
 */
export function Contact({ index = "05" }: { index?: string } = {}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grid scroll-mt-8 gap-8 rounded-card border-2 border-ink bg-canvas p-4 md:p-8 lg:grid-cols-2 lg:gap-section"
    >
      <div className="flex flex-col gap-6">
        <p className="flex items-center gap-2 font-mono text-label uppercase text-accent">
          <span className="border-thin border-accent px-2 text-caption">{index}</span>
          <span>Заявка</span>
        </p>
        <h2 id="contact-title" className="font-mono text-headline text-ink">
          Розкажіть про задачу
        </h2>
        <p className="font-sans text-lead text-ink-muted">
          Можна без готового ТЗ: опишіть, який процес з&apos;їдає час і скільки людей у ньому.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <ContactForm />
        <p className="font-sans text-caption text-ink-muted">
          Інші способи зв&apos;язку — на сторінці{" "}
          <Link href="/contact" className={linkStyle}>
            „Контакти“
          </Link>
        </p>
      </div>
    </section>
  );
}
