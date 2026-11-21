import Image from "next/image";
import workdesk from "@/assets/about/workdesk.jpg";
import { SectionHeader } from "./SectionHeader";

/**
 * Досвід (id: about-experience). Опис — docs/about.md, розділ «Досвід».
 * Текст обмеженої ширини, під ним фото на всю ширину контенту; однаково на всіх ширинах.
 */
export function AboutExperience() {
  return (
    <section id="about-experience" aria-labelledby="about-experience-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="about-experience-title" index="02" label="Досвід" title="З чим я працював" />
      <p className="font-sans text-lead text-ink md:max-w-xl">
        Чотири роки я працював дизайнером у Ґвара Медіа, тому знаю, як працює редакція зсередини. Зараз я працюю в GoIT і
        веду курси там та в Neoversity. Ще я тренер з автоматизації для журналістів у ЦЕДЕМ. Виступав із лекцією для
        журналістів ЦЕДЕМ і на мітапі GoIT.
      </p>
      <Image
        src={workdesk}
        alt="Стіл: газети й друкарські відбитки, блокнот зі схемою процесу і ноутбук зі схемою автоматизації"
        sizes="(min-width: 1280px) 1224px, calc(100vw - 32px)"
        placeholder="blur"
        className="aspect-video w-full object-cover"
      />
    </section>
  );
}
