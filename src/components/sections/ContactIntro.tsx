/**
 * Заголовок сторінки «Контакти» (id: contact-intro). Опис — docs/contact.md, розділ «Заголовок».
 * 375 і 768: усе одне під одним, картка часу відповіді під текстом;
 * від 1024: текст ліворуч (8 колонок), картка праворуч (4 колонки).
 */
export function ContactIntro() {
  return (
    <section id="contact-intro" className="grid scroll-mt-8 gap-8 pt-8 md:pt-section lg:grid-cols-12 lg:items-end">
      <div className="flex flex-col gap-6 lg:col-span-8">
        <p className="flex items-start gap-2 font-mono text-label uppercase text-accent">
          <span className="shrink-0 border-thin border-accent px-2 text-caption">01</span>
          <span>Контакти</span>
        </p>
        <h1 className="font-mono text-display text-ink">Контакти</h1>
        <p className="max-w-xl font-sans text-lead text-ink">Розкажіть про задачу або просто напишіть.</p>
        <p className="max-w-xl font-sans text-lead text-ink-muted">
          У першому листі напишіть, який процес з&apos;їдає час і скільки людей у ньому. Готове ТЗ не потрібне.
        </p>
      </div>
      <div className="flex flex-col gap-3 rounded-card border-2 border-ink bg-surface p-6 lg:col-span-4">
        <p className="font-mono text-label uppercase text-ink-muted">Час відповіді</p>
        <p className="font-mono text-headline text-ink">1 робочий день</p>
        <p className="font-sans text-body text-ink-muted">На пошту й форму. У LinkedIn відповідаю повільніше.</p>
      </div>
    </section>
  );
}
