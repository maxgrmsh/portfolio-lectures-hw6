import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies, draftMode } from "next/headers";
import keystaticConfig, { GITHUB_REPO, isGithubStorage } from "../../keystatic.config";

/** Кукі, яку Keystatic ставить після входу через GitHub: токен користувача (не httpOnly, path /). */
export const GITHUB_TOKEN_COOKIE = "keystatic-gh-access-token";

/** Гілка, з якої превʼю читає кейси. Гілок у проєкті немає: це main, куди адмінка пише кожне збереження. */
export const PREVIEW_REF = "main";

/** Слаг кейса: те саме правило, що в адмінці. */
export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Картинки кейсів лежать лише тут: `/images/work/<slug>/<файл>`. */
export const workImagePattern = /^\/images\/work\/[a-z0-9]+(?:-[a-z0-9]+)*\/[A-Za-z0-9._-]+$/;

const localReader = () => createReader(process.cwd(), keystaticConfig);
export type WorkReader = ReturnType<typeof localReader>;

export interface PreviewSession {
  reader: WorkReader;
  /** Токен GitHub користувача (у локальному режимі `null`, файли читаються з диска). */
  token: string | null;
}

/**
 * Сесія превʼю для поточного запиту або `null` (звичайний відвідувач).
 * Читає `draftMode()` і `cookies()`, тож викликати можна лише поза `"use cache"`.
 * `cookies()` читаємо тільки коли превʼю ввімкнено, щоб пререндер сторінок до нього не доходив.
 *
 * GitHub-режим: кейси читаються з GitHub API (гілка main) токеном із входу в адмінку, а не з диска деплою,
 * тож збережені, але ще не задеплоєні зміни видно одразу.
 * Локально (`npm run dev`): файли з диска.
 */
export async function getPreviewSession(): Promise<PreviewSession | null> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  if (!isGithubStorage) return { reader: localReader(), token: null };
  const token = (await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;
  if (!token) return null;
  return {
    reader: createGitHubReader(keystaticConfig, { repo: GITHUB_REPO, ref: PREVIEW_REF, token }) as unknown as WorkReader,
    token,
  };
}

/** Адреса картинки для превʼю: у GitHub-режимі файла ще немає в деплої, тому віддаємо його через `/api/preview/image`. */
export function previewImageSrc(src: string | null): string | null {
  if (!src || !isGithubStorage || !workImagePattern.test(src)) return src;
  return `/api/preview/image?path=${encodeURIComponent(src)}`;
}

/** Чи це адреса з нашого проксі: такі картинки показуємо без оптимізатора Next (він не передає кукі). */
export function isPreviewImage(src: string | null): boolean {
  return !!src && src.startsWith("/api/preview/image");
}

/** Файл репозиторію (гілка main) через GitHub API. `null`, якщо файла немає. */
export async function fetchRepoFile(repoPath: string, token: string): Promise<ArrayBuffer | null> {
  const url = `https://api.github.com/repos/${GITHUB_REPO}/contents/${repoPath}?ref=${PREVIEW_REF}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github.raw+json" },
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${res.status} для ${repoPath}`);
  return res.arrayBuffer();
}

/**
 * Чи має власник токена право писати в репозиторій. Саме це відрізняє власника сайту від будь-кого з акаунтом GitHub:
 * увійти через Keystatic може кожен, а токен без права запису превʼю не вмикає.
 */
export async function tokenCanWrite(token: string): Promise<boolean> {
  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    if (!res.ok) return false;
    const repo = (await res.json()) as { permissions?: { push?: boolean; admin?: boolean } };
    return repo.permissions?.push === true || repo.permissions?.admin === true;
  } catch {
    return false;
  }
}
