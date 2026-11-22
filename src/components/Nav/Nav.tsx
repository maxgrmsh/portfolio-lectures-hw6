"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";

export interface NavItem {
  /** Текст пункту. Великими літерами його робить компонент. */
  label: string;
  /** Адреса пункту. */
  href: string;
}

export interface NavProps {
  /** Пункти меню по порядку. */
  items: NavItem[];
  /** Текст кнопки праворуч. Без нього кнопки немає. */
  ctaLabel?: string;
  /** Адреса кнопки праворуч. */
  ctaHref?: string;
  /** Дія кнопки праворуч замість адреси, наприклад відкрити вікно заявки. Має перевагу над `ctaHref`. */
  onCtaClick?: () => void;
  /** Чи відкрите меню на вузькому екрані одразу. Для перегляду в Storybook; на сайті не задавайте. */
  defaultOpen?: boolean;
}

/** Чи веде `href` на сторінку `pathname`. Якорі (`/#about`) активними не бувають: вони ведуть у секцію, а не на сторінку. */
function isActive(href: string, pathname: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function itemClass(active: boolean) {
  return (
    `rounded-control font-mono text-label uppercase text-ink decoration-2 underline-offset-8 ${focusRing} ` +
    (active ? "font-bold underline decoration-accent" : "hover:underline hover:decoration-ink-muted")
  );
}

/** Логотип: імʼя моноширинним шрифтом і блок-курсор accent. */
function Logo({ active }: { active: boolean }) {
  return (
    <Link
      href="/"
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-1 rounded-control ${focusRing}`}
      aria-label="maxharmash, на головну"
    >
      <span
        className={`font-mono text-heading text-ink decoration-2 underline-offset-8 ${active ? "underline decoration-accent" : ""}`}
      >
        maxharmash
      </span>
      <span aria-hidden="true" className="h-5 w-3 bg-accent" />
    </Link>
  );
}

/**
 * Навігація сайту: логотип, пункти меню, кнопка праворуч.
 * Активну сторінку визначає сам компонент через `usePathname`.
 * До 1024px (375 і 768) пункти ховаються за кнопкою «Меню» (патерн disclosure).
 */
export function Nav({ items, ctaLabel, ctaHref, onCtaClick, defaultOpen = false }: NavProps) {
  const hasCta = Boolean(ctaLabel && (onCtaClick || ctaHref));
  const pathname = usePathname();
  const [open, setOpen] = useState(defaultOpen);
  const [openedOn, setOpenedOn] = useState(pathname);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Адреса змінилася: меню закривається (стан міняємо під час рендеру, без ефекту).
  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    setOpen(false);
  }

  const close = () => setOpen(false);

  // Escape закриває меню й повертає фокус на кнопку.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav aria-label="Основне меню" className="relative z-20 flex flex-col">
      <div className="flex items-center justify-between gap-6 py-4">
        <Logo active={pathname === "/"} />

        {/* Від 1024px: пункти в рядок. */}
        <ul className="hidden items-center gap-8 lg:flex">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href, pathname) ? "page" : undefined}
                className={itemClass(isActive(item.href, pathname))}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {hasCta && (
            <li>
              <Button href={onCtaClick ? undefined : ctaHref} onClick={onCtaClick} variant="secondary" size="md">
                {ctaLabel}
              </Button>
            </li>
          )}
        </ul>

        {/* Вузький екран: кнопка, що розгортає меню. */}
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className={`flex cursor-pointer items-center gap-2 rounded-control border-2 border-ink-muted px-4 py-3 font-mono text-label uppercase text-ink hover:border-ink lg:hidden ${focusRing}`}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none">
            {open ? (
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
          Меню
        </button>
      </div>

      {/* Вузький екран: випадна панель поверх контенту, сторінка під нею не зсувається. */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full rounded-card border-2 border-ink bg-canvas px-4 lg:hidden"
      >
        <ul className="flex flex-col py-2">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href, pathname) ? "page" : undefined}
                onClick={close}
                className={`block py-4 ${itemClass(isActive(item.href, pathname))}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        {hasCta && (
          <div className="pb-4">
            <Button
              href={onCtaClick ? undefined : ctaHref}
              variant="secondary"
              size="lg"
              onClick={() => {
                close();
                onCtaClick?.();
              }}
            >
              {ctaLabel}
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
