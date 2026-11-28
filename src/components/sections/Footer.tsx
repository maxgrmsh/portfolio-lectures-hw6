import Link from "next/link";

const links = [
  { label: "Як я працюю", href: "/#process" },
  { label: "Роботи", href: "/work" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

// py-1 дає полю натискання висоту 24px (текст 16px + 2 × 4px).
const linkClass =
  "inline-block rounded-control py-1 font-mono text-label uppercase text-ink-muted underline-offset-8 decoration-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Футер усіх сторінок (id: footer). Опис — docs/layout.md.
 * 375: усе одне під одним; 768: логотип і рік, під ними посилання в рядок;
 * від 1024: логотип і рік зліва, посилання в рядок справа.
 */
export function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col gap-6 border-t-2 border-ink py-8 lg:flex-row lg:items-center lg:justify-between"
    >
      <p className="flex items-center gap-2">
        <span className="font-mono text-heading text-ink">maxharmash</span>
        <span aria-hidden="true" className="h-5 w-3 bg-accent" />
        <span className="font-mono text-label uppercase text-ink-muted">© 2026</span>
      </p>
      <nav aria-label="Посилання у футері">
        <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-x-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            {/* Звичайне посилання, не next/link: Storybook — окремі статичні файли, не сторінка Next. */}
            <a href="/storybook" className={`${linkClass} underline`}>
              Дизайн-система в Storybook →
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
