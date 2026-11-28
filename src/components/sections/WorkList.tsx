import { WorkCard } from "@/components/WorkCard/WorkCard";
import type { Work } from "@/lib/work";

/** Сітка карток робіт: 375 — одна колонка, 768 — дві, від 1024 — три. Номер — позиція в списку. */
export function WorkList({ works }: { works: Work[] }) {
  return (
    <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {works.map((work, i) => (
        <li key={work.slug} className="flex">
          <div className="w-full">
            <WorkCard
              href={`/work/${work.slug}`}
              index={String(i + 1).padStart(2, "0")}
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
      ))}
    </ul>
  );
}
