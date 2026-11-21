/**
 * Заголовок сторінки «Контакти» (id: contact-intro). Опис — docs/contact.md, розділ «Заголовок».
 * На всіх ширинах усе одне під одним; підзаголовок і підказка — max-w-xl.
 */
export function ContactIntro() {
  return (
    <section id="contact-intro" className="flex scroll-mt-8 flex-col gap-6 pt-8 md:pt-section">
      <p className="flex items-start gap-2 font-mono text-label uppercase text-accent">
        <span className="shrink-0 border-thin border-accent px-2 text-caption">01</span>
        <span>Контакти</span>
      </p>
      <h1 className="font-mono text-display text-ink">Контакти</h1>
      <p className="max-w-xl font-sans text-lead text-ink">Розкажіть про задачу або просто напишіть.</p>
      <p className="max-w-xl font-sans text-lead text-ink-muted">
        У першому листі напишіть, який процес з&apos;їдає час і скільки людей у ньому. Готове ТЗ не потрібне.
      </p>
    </section>
  );
}
