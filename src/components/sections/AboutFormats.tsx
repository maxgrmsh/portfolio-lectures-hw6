import { ContactDialogButton } from "./ContactDialog";
import { SectionHeader } from "./SectionHeader";

const formats = [
  {
    index: "01",
    title: "Проєкт під ключ",
    text: "Від дослідження й концепції до готових макетів, дизайн-системи й супроводу розробки. Підходить для нового продукту, редизайну чи айдентики.",
  },
  {
    index: "02",
    title: "Лекція чи воркшоп",
    text: "Аудит інтерфейсу, воркшоп з UX чи з дизайну з AI для вашої команди. Так я навчаю студентів у GoIT та Neoversity і журналістів на тренінгах ЦЕДЕМ.",
  },
];

/**
 * Формати роботи (id: about-formats). Опис — docs/about.md, розділ «Формати».
 * Дві картки з рамкою line; під ними рядок і кнопка, що відкриває вікно заявки.
 * 375: картки одна під одною; від 768: дві в рядок.
 */
export function AboutFormats() {
  return (
    <section id="about-formats" aria-labelledby="about-formats-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="about-formats-title" index="03" label="Формати" title="Зроблю або навчу">
        Можу спроєктувати продукт чи бренд сам, а можу підсилити вашу команду порадою й навчанням.
      </SectionHeader>
      <ul className="grid gap-6 md:grid-cols-2">
        {formats.map((format) => (
          <li key={format.index} className="flex flex-col gap-4 rounded-card border-2 border-line bg-surface p-6">
            <span className="font-mono text-display text-accent">{format.index}</span>
            <h3 className="font-mono text-heading text-ink">{format.title}</h3>
            <p className="font-sans text-lead text-ink-muted">{format.text}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-stretch gap-4 md:flex-row md:items-center md:justify-between">
        <p className="font-sans text-lead text-ink">В обох форматах починаю з розмови про ваших користувачів.</p>
        <ContactDialogButton variant="secondary">Обговорити формат</ContactDialogButton>
      </div>
    </section>
  );
}
