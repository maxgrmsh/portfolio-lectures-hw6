import Image from "next/image";
import portrait from "@/assets/home/portrait.jpg";

/**
 * Вступ сторінки «Про мене» (id: about-intro). Опис — docs/about.md, розділ «Вступ».
 * 375: мітка, ім'я, фото на всю ширину, текст; 768: фото півшириною; від 1024: фото ліворуч (третина), текст праворуч.
 */
export function AboutIntro() {
  return (
    <section id="about-intro" className="flex scroll-mt-8 flex-col gap-8 pt-8 md:pt-section">
      <div className="flex flex-col gap-6">
        <p className="flex items-start gap-2 font-mono text-label uppercase text-accent">
          <span className="shrink-0 border-thin border-accent px-2 text-caption">01</span>
          <span>Про мене</span>
        </p>
        <h1 className="font-mono text-display text-ink">Максим Гармаш</h1>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:gap-section">
        <div className="relative w-full shrink-0 md:w-1/2 lg:w-1/3">
          <Image
            src={portrait}
            alt="Максим Гармаш у горах, у капелюсі й сонцезахисних окулярах"
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, calc(100vw - 32px)"
            placeholder="blur"
            loading="eager"
            className="aspect-4/3 w-full object-cover lg:aspect-portrait"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <p className="font-mono text-heading text-ink">Я проєктую так, щоб людям було просто</p>
          <p className="max-w-xl font-sans text-lead text-ink-muted">
            Я продуктовий і бренд-дизайнер, понад 7 років у дизайні. Роблю застосунки, айдентику, дизайн-системи й сайти для
            стартапів і невеликих брендів. Починаю з розмов з людьми, а не з пікселів, і доводжу дизайн до релізу. Мій шлях ішов від
            друку й медіа до продуктового дизайну, а AI став для мене робочим інструментом.
          </p>
        </div>
      </div>
    </section>
  );
}
