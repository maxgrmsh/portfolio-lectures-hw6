import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { WorkBody } from "@/components/sections/WorkBody";
import { WorkList } from "@/components/sections/WorkList";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "@/lib/site";
import { isPreviewImage } from "@/lib/preview";
import { getPublishedWorks, getWorkForRequest } from "@/lib/work";

// Сторінка кейсу чекає на slug з адреси: миттєвий перехід зі статичною оболонкою тут не потрібен.
export const instant = false;

/** Скільки інших робіт показуємо внизу. */
const OTHER_LIMIT = 3;

// Лише опубліковані кейси: чернетки в список адрес не потрапляють.
export async function generateStaticParams() {
  const works = await getPublishedWorks();
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await getWorkForRequest(slug);
  if (!found) return {};
  const { work, preview } = found;

  const title = `${work.title} — ${SITE_NAME}`;
  const description = work.summary || undefined;
  const url = `/work/${work.slug}`;
  // Картинка з поля OG в адмінці (1200×630); якщо поле порожнє, беремо спільну картинку сайту.
  const image = work.ogImage
    ? { url: work.ogImage, width: 1200, height: 630, alt: work.title }
    : DEFAULT_OG_IMAGE;

  // Превʼю чернетки не індексуємо й не шерим: лише для власника.
  if (preview) return { title: `Превʼю: ${title}`, robots: { index: false, follow: false } };

  return {
    title,
    description,
    alternates: { canonical: url },
    // openGraph не успадковується від layout, тож тут задаємо все потрібне.
    openGraph: { type: "article", siteName: SITE_NAME, locale: "uk_UA", url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const backLink =
  "inline-block self-start rounded-control py-1 font-mono text-label uppercase text-ink-muted underline-offset-8 decoration-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export default async function WorkCasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const found = await getWorkForRequest(slug);
  if (!found) notFound();
  const { work } = found;

  const others = (await getPublishedWorks()).filter((w) => w.slug !== work.slug).slice(0, OTHER_LIMIT);
  const meta = [work.role, work.year].filter(Boolean).join(" · ");

  return (
    <main className="flex flex-col gap-section pb-section">
      <article className="flex flex-col gap-8 pt-8 md:pt-section">
        <div className="flex flex-col gap-6">
          <Link href="/work" className={backLink}>
            ← Усі роботи
          </Link>
          {meta && <p className="font-mono text-label uppercase text-accent">{meta}</p>}
          <h1 className="font-mono text-display text-ink">{work.title}</h1>
          {work.summary && <p className="max-w-xl font-sans text-lead text-ink-muted">{work.summary}</p>}
          {work.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Теги">
              {work.tags.map((tag) => (
                <li key={tag} className="border-thin border-ink-muted px-2 font-mono text-caption text-ink-muted">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Обкладинка заповнює рамку з фіксованою пропорцією, тож будь-яка картинка не змінює верстку. */}
        {work.cover && (
          <div className="relative aspect-4/3 w-full overflow-hidden border-2 border-line bg-line md:aspect-video lg:aspect-cover">
            <Image
              src={work.cover}
              alt={work.coverAlt}
              fill
              priority
              unoptimized={isPreviewImage(work.cover)}
              sizes="(min-width: 1280px) 1224px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)"
              className="object-cover"
            />
          </div>
        )}

        <WorkBody slug={work.slug} />
      </article>

      {others.length > 0 && (
        <section id="work-others" aria-labelledby="work-others-title" className="flex scroll-mt-8 flex-col gap-8">
          <SectionHeader id="work-others-title" index="02" label="Роботи" title="Інші роботи" />
          <WorkList works={others} />
        </section>
      )}
    </main>
  );
}
