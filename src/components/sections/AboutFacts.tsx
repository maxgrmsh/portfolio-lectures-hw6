import { SectionHeader } from "./SectionHeader";

const facts = [
  { index: "01", text: "Після першого тренінгу в ЦЕДЕМ мене запросили стати постійним тренером." },
  { index: "02", text: "Професійно кодити не вмію, але свої дизайни доводжу до робочого прототипу з AI." },
  { index: "03", text: "Серед моїх власних інструментів є система бренду в коді та плагін для Figma." },
  { index: "04", text: "Клієнтів, яких я консультував, не називаю без їхнього дозволу." },
];

/**
 * Кілька фактів (id: about-facts). Опис — docs/about.md, розділ «Кілька фактів».
 * 375 і 768: одна колонка; від 1024: дві колонки, порядок рядками.
 */
export function AboutFacts() {
  return (
    <section id="about-facts" aria-labelledby="about-facts-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="about-facts-title" index="04" label="Факти" title="Кілька фактів про мене" />
      <ol className="grid lg:grid-cols-2 lg:gap-x-section">
        {facts.map((fact) => (
          <li key={fact.index} className="flex items-baseline gap-4 border-b-2 border-line py-6">
            <span className="shrink-0 font-mono text-heading text-accent">{fact.index}</span>
            <p className="min-w-0 font-sans text-lead text-ink">{fact.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
