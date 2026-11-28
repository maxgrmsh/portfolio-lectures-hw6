import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../keystatic.config";
import { getPreviewSession, previewImageSrc, slugPattern } from "./preview";

/** Кейс без тексту: усе, що потрібно картці, шапці кейса й метаданим. Лише прості дані. */
export interface Work {
  /** Назва теки кейса, адреса сторінки: /work/<slug>. */
  slug: string;
  title: string;
  role: string;
  year: number | null;
  order: number;
  tags: string[];
  summary: string;
  /** Адреса картинки в public/ (`/images/work/<slug>/cover.webp`) або null, якщо обкладинки немає. */
  cover: string | null;
  coverAlt: string;
  ogImage: string | null;
}

/**
 * Строк життя кешу. У `next dev` правки з адмінки мають з'являтися на сайті майже одразу (оновлення раз на секунду),
 * на справжньому сайті кейси змінюються лише з новим деплоєм, тож кеш довгий.
 * `expire` не задаємо (за замовчуванням не спливає), тож запис лишається у статичній оболонці сторінки.
 */
export function contentCacheLife() {
  cacheLife({ stale: 300, revalidate: process.env.NODE_ENV === "development" ? 1 : 3600 });
}

const reader = () => createReader(process.cwd(), keystaticConfig);

/**
 * Усі опубліковані кейси за полем order (за зростанням). Чернетки (`draft: true`) сюди не потрапляють.
 * Єдине місце, де ми читаємо список кейсів: список, головна, «Інші роботи» і generateStaticParams беруть їх звідси.
 * `use cache`: читання файлів — це «незакешовані дані», тож без кешу сторінка не потрапила б у статичну оболонку.
 */
export async function getPublishedWorks(): Promise<Work[]> {
  "use cache";
  contentCacheLife();
  const all = await reader().collections.work.all();
  return all
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => toWork(slug, entry))
    .sort((a, b) => a.order - b.order || (b.year ?? 0) - (a.year ?? 0) || a.slug.localeCompare(b.slug));
}

/**
 * Один опублікований кейс. Для чернетки й неіснуючого слага — `null` (сторінка тоді віддає 404).
 */
export async function getPublishedWork(slug: string): Promise<Work | null> {
  "use cache";
  contentCacheLife();
  if (!slugPattern.test(slug)) return null;
  const entry = await reader().collections.work.read(slug);
  if (!entry || entry.draft) return null;
  return toWork(slug, entry);
}

/**
 * Кейс для сторінки `/work/[slug]`. Звичайному відвідувачу — лише опублікований (кеш, `getPublishedWork`).
 * У режимі превʼю — той самий кейс, навіть чернетка, прочитаний без кешу: у GitHub-режимі з гілки main через GitHub API
 * (тож збережене в адмінці видно ще до нового деплою), локально з файлів.
 * Не `"use cache"`: токен береться з кукі, а `cookies()` у кеші заборонені, до того ж превʼю має обходити кеш.
 */
export async function getWorkForRequest(slug: string): Promise<{ work: Work; preview: boolean } | null> {
  const session = await getPreviewSession();
  if (!session) {
    const work = await getPublishedWork(slug);
    return work ? { work, preview: false } : null;
  }
  if (!slugPattern.test(slug)) return null;
  const entry = await session.reader.collections.work.read(slug);
  if (!entry) return null;
  const work = toWork(slug, entry);
  return { work: { ...work, cover: previewImageSrc(work.cover), ogImage: previewImageSrc(work.ogImage) }, preview: true };
}

type WorkEntry = NonNullable<Awaited<ReturnType<ReturnType<typeof reader>["collections"]["work"]["read"]>>>;

function toWork(slug: string, entry: WorkEntry): Work {
  return {
    slug,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags],
    summary: entry.summary,
    cover: entry.cover,
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage,
  };
}
