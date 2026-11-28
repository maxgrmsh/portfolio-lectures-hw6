import { Button } from "@/components/Button/Button";
import { getPublishedWorks } from "@/lib/work";
import { SectionHeader } from "./SectionHeader";
import { WorkList } from "./WorkList";

/** Скільки робіт показуємо на головній. */
const LIMIT = 3;

/**
 * Секція «Роботи» на головній (id: work). Опис — docs/homepage.md, розділ «Роботи».
 * Перші опубліковані кейси за порядком і кнопка на всі роботи. Немає кейсів — секції немає.
 * 375: картки одна під одною; 768: у дві колонки; від 1024: у три.
 */
export async function Work() {
  const works = (await getPublishedWorks()).slice(0, LIMIT);
  if (works.length === 0) return null;
  return (
    <section id="work" aria-labelledby="work-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="work-title" index="03" label="Роботи" title="Що я вже зробив">
        Застосунки, айдентика, дизайн-системи й сайти — від дослідження до результату.
      </SectionHeader>
      <WorkList works={works} />
      <div className="grid md:flex">
        <Button href="/work" variant="secondary" size="lg">
          Усі роботи →
        </Button>
      </div>
    </section>
  );
}
