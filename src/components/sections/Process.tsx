import { ContactDialogButton } from "./ContactDialog";
import { SectionHeader } from "./SectionHeader";

const steps = [
  {
    index: "01",
    title: "Досліджую",
    text: "Говорю з користувачами й командою, дивлюся на конкурентів і дані, щоб зрозуміти справжню задачу.",
  },
  {
    index: "02",
    title: "Проєктую й тестую",
    text: "Від схем і прототипів до фінального дизайну. Кожне рішення перевіряю на живих людях до розробки.",
  },
  {
    index: "03",
    title: "Передаю й супроводжую",
    text: "Збираю дизайн-систему й специфікації, працюю з розробниками до релізу й дивлюся на метрики після.",
  },
];

/**
 * Секція «Як я працюю» (id: process). Опис — docs/homepage.md, розділ «Як я працюю».
 * Кроки — рядки один під одним. 375: номер, назва й опис стовпчиком;
 * від 768: номер, назва й опис у рядок.
 */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="process-title" index="02" label="Процес" title="Як я працюю">
        Три кроки від першої розмови до продукту, яким користуються люди.
      </SectionHeader>
      <ol className="flex flex-col">
        {steps.map((step) => (
          <li
            key={step.index}
            className="group grid gap-3 border-b-2 border-line py-6 transition-colors first:border-t-2 hover:border-ink md:grid-cols-12 md:items-baseline md:gap-6"
          >
            <span className="font-mono text-display text-accent md:col-span-2">{step.index}</span>
            <h3 className="font-mono text-heading text-ink md:col-span-4">{step.title}</h3>
            <p className="font-sans text-lead text-ink-muted md:col-span-6">{step.text}</p>
          </li>
        ))}
      </ol>
      {/* 375: кнопка на всю ширину; від 768 — за шириною тексту. */}
      <div className="grid md:flex">
        <ContactDialogButton variant="secondary">Обговорити проєкт</ContactDialogButton>
      </div>
    </section>
  );
}
