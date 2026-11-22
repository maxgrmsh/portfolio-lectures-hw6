import { SectionHeader } from "./SectionHeader";

const steps = [
  {
    index: "01",
    title: "Ви пишете",
    text: "На пошту, у LinkedIn або через форму. Опишіть процес, що з'їдає час, і скільки людей у ньому.",
  },
  { index: "02", title: "Я відповідаю", text: "Протягом одного робочого дня, на вашу пошту." },
  {
    index: "03",
    title: "Розбираємо процес",
    text: "Шукаємо кроки, які щодня повторюються руками, і обираємо один процес для пілоту.",
  },
];

/**
 * Що буде після листа (id: contact-steps). Опис — docs/contact.md, розділ «Після листа».
 * 375: кроки один під одним; від 768: три колонки з лінією зверху.
 */
export function ContactSteps() {
  return (
    <section id="contact-steps" aria-labelledby="contact-steps-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="contact-steps-title" index="02" label="Як усе відбувається" title="Після вашого листа" />
      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <li key={step.index} className="flex flex-col gap-3 border-t-2 border-line pt-6">
            <span className="font-mono text-heading text-accent">{step.index}</span>
            <h3 className="font-mono text-heading text-ink">{step.title}</h3>
            <p className="font-sans text-lead text-ink-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
