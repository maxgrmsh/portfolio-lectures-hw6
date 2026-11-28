"use client";

import { Nav } from "@/components/Nav/Nav";
import { useContactDialog } from "./ContactDialog";

// Пункти меню ведуть на сторінки, що існують. Ім'я зліва (логотип) веде на «/».
const navItems = [
  { label: "Роботи", href: "/work" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

/**
 * Шапка сайту (id: nav). Опис — docs/layout.md.
 * Кнопка «Написати» відкриває вікно заявки.
 * Окремий клієнтський файл, щоб app/layout.tsx лишався серверним.
 */
export function SiteHeader() {
  const openDialog = useContactDialog();
  return (
    <header id="nav">
      <Nav items={navItems} ctaLabel="Написати" ctaHref="/contact" onCtaClick={openDialog ?? undefined} />
    </header>
  );
}
