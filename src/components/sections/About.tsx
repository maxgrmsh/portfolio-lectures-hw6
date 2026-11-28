import Link from "next/link";
import { SectionHeader } from "./SectionHeader";

// Стиль посилання в тексті: той самий, що в ContactChannels.
const linkStyle =
  "font-sans text-lead text-ink underline decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Секція «Про мене» (id: about). Опис — docs/homepage.md, розділ «Про мене».
 * Абзац і під ним посилання на /about; решта вмісту — на сторінці /about.
 * 375: текст на всю ширину; від 768: ширина тексту обмежена (до 576 px).
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="about-title" index="04" label="Про мене" title="Коротко про мене" />
      <div className="flex flex-col items-start gap-4 md:max-w-xl">
        <p className="font-sans text-lead text-ink">
          Понад 7 років у дизайні, з них 4 роки дизайнером у Ґвара Медіа, зараз — у GoIT. Проєктую застосунки, айдентику й сайти, будую дизайн-системи
          і викладаю дизайн та роботу з AI у GoIT, Neoversity й на тренінгах ЦЕДЕМ.
        </p>
        <Link href="/about" className={linkStyle}>
          Більше про мене
        </Link>
      </div>
    </section>
  );
}
