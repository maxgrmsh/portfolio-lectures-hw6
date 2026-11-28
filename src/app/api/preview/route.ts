import { cookies, draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { isGithubStorage } from "../../../../keystatic.config";
import { GITHUB_TOKEN_COOKIE, slugPattern, tokenCanWrite } from "@/lib/preview";

/**
 * Вхід у превʼю чернеток. Адмінка Keystatic відкриває сюди пункт «Preview» запису: `/api/preview?slug=<slug>`.
 *
 * Хто може ввімкнути:
 * - локально (`npm run dev`, файли на диску): будь-хто, адже це комп'ютер власника;
 * - на сайті (GitHub-режим): лише той, хто увійшов в адмінку (кукі `keystatic-gh-access-token`) і чий токен
 *   має право запису в репозиторій. Пароля чи секрету в адресі немає, окремого PAT теж.
 * Адресу переходу будуємо з перевіреного слага, а не беремо з запиту.
 */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!slugPattern.test(slug)) {
    return new Response("Некоректна адреса кейса.", { status: 400 });
  }

  if (isGithubStorage) {
    const token = (await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;
    if (!token || !(await tokenCanWrite(token))) {
      return new Response("Превʼю доступне лише власнику сайту: увійдіть в адмінку /keystatic через GitHub і відкрийте превʼю звідти.", {
        status: 401,
        headers: { "Cache-Control": "no-store" },
      });
    }
  }

  (await draftMode()).enable();
  const target = new URL(`/work/${slug}`, request.url);
  return NextResponse.redirect(target, { status: 307, headers: { "Cache-Control": "no-store" } });
}
