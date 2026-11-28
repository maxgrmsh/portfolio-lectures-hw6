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
}

/**
 * Картка роботи: обкладинка, номер і назва, роль і рік, теги, короткий опис. Уся картка клікабельна.
 * Обкладинка лежить у рамці `aspect-cover` і заповнює її (`object-cover`), тож картинка будь-яких пропорцій
 * не змінює висоту картки. Кути `rounded-card`, відступи з кроків 8–32px.
 */
export function WorkCard({ href, title, description, cover, coverAlt = "", index, role, year, tags = [] }: WorkCardProps) {
  const meta = [role, year].filter(Boolean).join(" · ");
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <span className="relative block aspect-cover overflow-hidden rounded-card border-2 border-line bg-line transition-colors group-hover:border-ink">
        {cover && (
          <Image
            src={cover}
            alt={coverAlt}
            fill
            sizes="(min-width: 1024px) 392px, (min-width: 768px) 50vw, 100vw"
            // Розмиття доступне лише для статичного імпорту: для адреси з public/ його немає.
            placeholder={typeof cover === "string" ? "empty" : "blur"}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </span>
      <span className="flex items-baseline gap-2">
        {index && <span className="font-mono text-caption text-accent">{index}</span>}
        <span className="font-mono text-title text-ink decoration-accent decoration-2 underline-offset-4 group-hover:underline">
          {title}
        </span>
      </span>
      {meta && <span className="font-mono text-caption uppercase text-ink-muted">{meta}</span>}
      {tags.length > 0 && (
        <span className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="border-thin border-ink-muted px-2 font-mono text-caption text-ink-muted">
              {tag}
            </span>
          ))}
        </span>
      )}
      {description && <span className="font-sans text-body text-ink-muted">{description}</span>}
    </Link>
  );
}
