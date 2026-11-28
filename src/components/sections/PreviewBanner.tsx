import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { isGithubStorage } from "../../../keystatic.config";
import { GITHUB_TOKEN_COOKIE } from "@/lib/preview";
import { Button } from "@/components/Button/Button";

/** Вихід із превʼю: вимикає режим чернеток (кукі `__prerender_bypass`) і повертає на список робіт. */
async function exitPreview() {
  "use server";
  (await draftMode()).disable();
  redirect("/work");
}

/**
 * Плашка режиму превʼю: видно лише власнику, у якого ввімкнено Draft Mode (вмикається з адмінки, пункт «Preview» запису).
 * Кнопка «Вийти з превʼю» — форма з серверною дією.
 */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;
  // Токен із входу в адмінку живе близько 8 годин. Без нього в GitHub-режимі показуємо опубліковану версію.
  const expired = isGithubStorage && !(await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;

  return (
    <aside
      role="status"
      className="flex flex-col gap-3 border-b-2 border-ink bg-accent px-4 py-3 md:flex-row md:items-center md:justify-between md:px-8"
    >
      <p className="font-mono text-label uppercase text-ink">
        Режим превʼю: ви бачите чернетки, відвідувачі їх не бачать.
        {expired && " Сеанс GitHub скінчився: увійдіть в адмінку й відкрийте превʼю знову."}
      </p>
      <form action={exitPreview}>
        <Button type="submit" variant="secondary">
          Вийти з превʼю
        </Button>
      </form>
    </aside>
  );
}
