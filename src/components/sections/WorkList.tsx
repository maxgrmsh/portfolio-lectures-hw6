import { WorkCard } from "@/components/WorkCard/WorkCard";
import type { Work } from "@/lib/work";

export interface WorkListProps {
  works: Work[];
  /** Перша робота — велика картка на всю ширину (сторінка /work). */
  featureFirst?: boolean;
  /** Номери карток: з якого числа починати. За замовчуванням — позиція в списку. */
  indexes?: string[];
  /** Рівень заголовка назви в картці. */
  headingLevel?: "h2" | "h3";
}

/**
 * Сітка карток робіт: 375 — одна колонка, 768 — дві, від 1024 — три (або дві під великою карткою).
 * Картки в ряду однакової висоти.
 */
export function WorkList({ works, featureFirst = false, indexes, headingLevel = "h3" }: WorkListProps) {
  const [first, ...rest] = works;
  const items = featureFirst ? rest : works;
  const indexOf = (i: number) => indexes?.[i] ?? String(i + 1).padStart(2, "0");

  return (
    <div className="flex flex-col gap-8">
      {featureFirst && first && (
        <WorkCard
          variant="featured"
          headingLevel={headingLevel}
          href={`/work/${first.slug}`}
          index={indexOf(0)}
          title={first.title}
          role={first.role}
          year={first.year}
          tags={first.tags}
          description={first.summary}
          cover={first.cover ?? undefined}
          coverAlt={first.coverAlt}
        />
      )}
      {items.length > 0 && (
        <ul className={`grid gap-8 md:grid-cols-2 ${featureFirst || items.length < 3 ? "" : "lg:grid-cols-3"}`}>
          {items.map((work, i) => {
            // У сітці з великою першою карткою непарна остання не лишається сама: стає великою на всю ширину.
            const lastAlone = featureFirst && items.length % 2 === 1 && i === items.length - 1;
            return (
            <li key={work.slug} className={`flex ${lastAlone ? "md:col-span-2" : ""}`}>
              <div className="w-full">
                <WorkCard
                  variant={lastAlone ? "featured" : "default"}
                  headingLevel={headingLevel}
                  href={`/work/${work.slug}`}
                  index={indexOf(featureFirst ? i + 1 : i)}
                  title={work.title}
                  role={work.role}
                  year={work.year}
                  tags={work.tags}
                  description={work.summary}
                  cover={work.cover ?? undefined}
                  coverAlt={work.coverAlt}
                />
              </div>
            </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
