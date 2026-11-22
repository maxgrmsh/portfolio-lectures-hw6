import { ContactForm } from "./ContactForm";

/**
 * Форма на сторінці «Контакти» (id: contact-form). Опис — docs/contact.md, розділ «Форма».
 * Картка з рамкою, як секція заявки на головній. 375 і 768: одна колонка; від 1024: заголовок ліворуч, форма праворуч.
 */
export function ContactFormSection() {
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="grid scroll-mt-8 gap-8 rounded-card border-2 border-ink bg-canvas p-4 md:p-8 lg:grid-cols-2 lg:gap-section"
    >
      <div className="flex flex-col gap-6">
        <p className="flex items-center gap-2 font-mono text-label uppercase text-accent">
          <span className="border-thin border-accent px-2 text-caption">03</span>
          <span>Форма</span>
        </p>
        <h2 id="contact-form-title" className="font-mono text-headline text-ink">
          Або напишіть тут
        </h2>
      </div>
      <ContactForm />
    </section>
  );
}
