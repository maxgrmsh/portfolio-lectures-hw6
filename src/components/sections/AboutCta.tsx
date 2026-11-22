import { Button } from "@/components/Button/Button";
import { ContactDialogButton } from "./ContactDialog";

/**
 * Заклик (id: about-cta). Опис — docs/about.md, розділ «Заклик».
 * Картка з рамкою, як секція заявки. 375: текст, під ним кнопки на всю ширину; від 768: текст ліворуч, кнопки праворуч.
 * Основна кнопка веде на /contact, друга відкриває вікно заявки.
 */
export function AboutCta() {
  return (
    <section
      id="about-cta"
      aria-labelledby="about-cta-title"
      className="grid scroll-mt-8 gap-8 rounded-card border-2 border-ink bg-canvas p-4 md:flex md:items-center md:justify-between md:p-8"
    >
      <h2 id="about-cta-title" className="sr-only">
        Написати мені
      </h2>
      <p className="font-sans text-lead text-ink md:max-w-xl">
        Якщо у вашій команді багато ручної рутини, розкажіть, що саме забирає час.
      </p>
      <div className="grid gap-4 md:flex md:shrink-0 md:flex-wrap md:justify-end">
        <Button href="/contact" size="lg">
          Написати мені
        </Button>
        <ContactDialogButton variant="secondary">Форма тут</ContactDialogButton>
      </div>
    </section>
  );
}
