import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export interface WorkCardProps {
  /** Адреса сторінки кейсу. Уся картка — одне посилання. */
  href: string;
  /** Назва роботи. */
  title: string;
  /** Короткий опис в один рядок: яку рутину прибрала робота. Порожній — рядка немає. */
  description?: string;
  /** Обкладинка: статичний імпорт (`import cover from "@/assets/cases/…"`) або адреса з `public/` (`/images/work/…`). Без неї лишається порожня рамка. */
  cover?: StaticImageData | string;
  /** Опис обкладинки для скрінрідера. Порожній рядок — якщо картинка лише декор. */
  coverAlt?: string;
  /** Номер роботи («01»). Необовʼязковий. */
  index?: string;
  /** Ваша роль у роботі. */
  role?: string;
  /** Рік. */
  year?: number | null;
  /** Теги: короткі слова. */
  tags?: string[];
  /** `featured` — велика картка: від 1024 обкладинка ліворуч, текст праворуч. Для першої роботи в списку. */
  variant?: "default" | "featured";
  /** Рівень заголовка назви: `h3` під заголовком секції, `h2` — коли картки стоять одразу під h1. */
  headingLevel?: "h2" | "h3";
}

/**
 * Картка роботи: службовий рядок (номер і рік), обкладинка, назва, роль, опис, теги й «Читати кейс →».
 * Уся картка — одне посилання. Рамка ink, поверхня surface; на наведенні рамка й стрілка стають accent,
 * картка трохи піднімається. Обкладинка заповнює рамку `aspect-cover`, тож картинка будь-яких пропорцій
 * не змінює висоту картки.
 */
export function WorkCard({
  href,
  title,
  description,
  cover,
  coverAlt = "",
  index,
  role,
  year,
  tags = [],
  variant = "default",
  headingLevel = "h3",
}: WorkCardProps) {
  const featured = variant === "featured";
  const Heading = headingLevel;
  return (
    <Link
      href={href}
      className={`group flex h-full flex-col rounded-card border-2 border-ink bg-surface transition-transform duration-200 hover:-translate-y-2 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        featured ? "lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <span
        className={`flex items-center justify-between gap-3 border-b-2 border-ink px-4 py-2 font-mono text-caption uppercase text-ink-muted group-hover:border-accent ${
          featured ? "lg:col-span-2" : ""
        }`}
      >
        <span>
          {index ? (
            <>
              <span className="text-accent">{index}</span> / кейс
            </>
          ) : (
            "кейс"
          )}
        </span>
        {year ? <span>{year}</span> : null}
      </span>

      <span
        className={`relative block aspect-cover overflow-hidden bg-line ${
          featured ? "lg:aspect-auto lg:min-h-full lg:border-r-2 lg:border-ink lg:group-hover:border-accent" : ""
        }`}
      >
        {cover && (
          <Image
            src={cover}
            alt={coverAlt}
            fill
            sizes={
              featured
                ? "(min-width: 1280px) 608px, (min-width: 1024px) 50vw, 100vw"
                : "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            }
            // Розмиття доступне лише для статичного імпорту: для адреси з public/ його немає.
            placeholder={typeof cover === "string" ? "empty" : "blur"}
            className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </span>

      <div className={`flex grow flex-col gap-4 p-4 md:p-6 ${featured ? "lg:justify-between lg:p-8" : ""}`}>
        <div className="flex flex-col gap-3">
          {role && <span className="font-mono text-caption uppercase text-accent">{role}</span>}
          <Heading className={`font-mono text-ink ${featured ? "text-headline" : "text-heading"}`}>{title}</Heading>
          {description && (
            <span className={`font-sans text-ink-muted ${featured ? "text-lead" : "text-body"}`}>{description}</span>
          )}
        </div>
        <span className="mt-auto flex flex-col gap-4">
          {tags.length > 0 && (
            <span className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="border-thin border-ink-muted px-2 font-mono text-caption text-ink-muted">
                  {tag}
                </span>
              ))}
            </span>
          )}
          <span className="flex items-center justify-between border-t-2 border-line pt-3 font-mono text-label uppercase text-ink">
            Читати кейс
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-2 group-hover:text-accent motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </span>
      </div>
    </Link>
  );
}
