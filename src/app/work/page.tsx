import type { Metadata } from "next";
import { WorkList } from "@/components/sections/WorkList";
import { getPublishedWorks } from "@/lib/work";

export const metadata: Metadata = {
  title: "Роботи — Максим Гармаш",
  description: "Кейси з автоматизації рутинних процесів для медіа й невеликих команд.",
};

export default async function WorkPage() {
  const works = await getPublishedWorks();
  return (
    /* Секції зверху вниз; відстань між ними — токен розкладки section. */
    <main className="flex flex-col gap-section pb-section">
      <section id="work-intro" className="flex scroll-mt-8 flex-col gap-6 pt-8 md:pt-section">
        <p className="flex items-start gap-2 font-mono text-label uppercase text-accent">
          <span className="shrink-0 border-thin border-accent px-2 text-caption">01</span>
          <span>Роботи</span>
        </p>
        <h1 className="font-mono text-display text-ink">Роботи</h1>
        <p className="max-w-xl font-sans text-lead text-ink-muted">
          Кейси про те, як рутина в редакціях і командах перестала з&apos;їдати робочий день.
        </p>
      </section>
      <section id="work-list" aria-label="Список робіт" className="scroll-mt-8">
        {works.length > 0 ? (
          <WorkList works={works} />
        ) : (
          <p className="font-sans text-lead text-ink-muted">Роботи з&apos;являться тут незабаром.</p>
        )}
      </section>
    </main>
  );
}
