import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { WorkList } from "@/components/sections/WorkList";
import { getPublishedWorks } from "@/lib/work";

export const metadata: Metadata = {
  title: "Роботи — Максим Гармаш",
  description: "Кейси з продуктового дизайну, айдентики, дизайн-систем і вебу: задача, процес, рішення й результат.",
};

/** «1 кейс», «3 кейси», «5 кейсів». */
function casesLabel(n: number) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} кейс`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} кейси`;
  return `${n} кейсів`;
}

export default async function WorkPage() {
  const works = await getPublishedWorks();
  return (
    /* Секції зверху вниз; відстань між ними — токен розкладки section. */
    <main className="flex flex-col gap-section pb-section">
      <section
        id="work-intro"
        className="flex scroll-mt-8 flex-col gap-6 pt-8 md:pt-section lg:flex-row lg:items-end lg:justify-between lg:gap-8"
      >
        <div className="flex flex-col gap-6">
          <p className="flex items-start gap-2 font-mono text-label uppercase text-accent">
            <span className="shrink-0 border-thin border-accent px-2 text-caption">01</span>
            <span>Роботи</span>
          </p>
          <h1 className="font-mono text-display text-ink">Що я вже зробив</h1>
          <p className="max-w-xl font-sans text-lead text-ink-muted">
            Продуктовий дизайн, айдентика, дизайн-системи й веб. У кожному кейсі — задача, дослідження,
            рішення, результат у цифрах і те, що я зробив би інакше.
          </p>
        </div>
        {works.length > 0 && (
          <p className="font-mono text-label uppercase text-ink-muted lg:pb-2">{casesLabel(works.length)}</p>
        )}
      </section>

      <section id="work-list" aria-label="Список робіт" className="scroll-mt-8">
        {works.length > 0 ? (
          <WorkList works={works} featureFirst headingLevel="h2" />
        ) : (
          <p className="font-sans text-lead text-ink-muted">Роботи з&apos;являться тут незабаром.</p>
        )}
      </section>

      <Contact index="02" />
    </main>
  );
}
