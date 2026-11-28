import Image from "next/image";
import workdesk from "@/assets/about/workdesk.jpg";
import { SectionHeader } from "./SectionHeader";

const places = [
  { org: "Ґвара Медіа", role: "Дизайнер, 4 роки", text: "Айдентика, верстка й digital-продукти медіа. Тут я навчився працювати з дедлайнами й великими командами." },
  { org: "GoIT", role: "Зараз", text: "Працюю дизайнером і веду курси з дизайну." },
  { org: "Neoversity", role: "Курси", text: "Викладаю UX/UI і дизайн з AI." },
  {
    org: "ЦЕДЕМ",
    role: "Тренер",
    text: "Навчаю журналістів працювати з AI. Після першого тренінгу мене запросили постійним тренером.",
  },
  { org: "Виступи", role: "Лекції й мітапи", text: "Лекція для журналістів ЦЕДЕМ, мітап GoIT." },
];

/**
 * Досвід (id: about-experience). Опис — docs/about.md, розділ «Досвід».
 * Лід, під ним місця роботи рядками з лінією, під ними фото на всю ширину контенту.
 * 375: у рядку назва, роль і текст одне під одним; від 768: у три колонки.
 */
export function AboutExperience() {
  return (
    <section id="about-experience" aria-labelledby="about-experience-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="about-experience-title" index="02" label="Досвід" title="З чим я працював">
        Понад 7 років у дизайні: від друку й медіа до продуктів і брендів.
      </SectionHeader>
      <ul className="flex flex-col">
        {places.map((place) => (
          <li
            key={place.org}
            className="grid gap-2 border-b-2 border-line py-6 first:border-t-2 md:grid-cols-12 md:items-baseline md:gap-6"
          >
            <h3 className="font-mono text-heading text-ink md:col-span-3">{place.org}</h3>
            <p className="font-mono text-label uppercase text-accent md:col-span-3">{place.role}</p>
            <p className="font-sans text-lead text-ink-muted md:col-span-6">{place.text}</p>
          </li>
        ))}
      </ul>
      <Image
        src={workdesk}
        alt="Стіл: газети й друкарські відбитки, блокнот зі схемою процесу і ноутбук зі схемою процесу"
        sizes="(min-width: 1280px) 1224px, calc(100vw - 32px)"
        placeholder="blur"
        className="aspect-video w-full object-cover"
      />
    </section>
  );
}
