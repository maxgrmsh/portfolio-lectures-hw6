import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import Markdoc, { type Node, type RenderableTreeNode, Tag } from "@markdoc/markdoc";
import { imageSize } from "image-size";
import Image from "next/image";
import type { ReactNode } from "react";
import { contentCacheLife } from "@/lib/work";
import keystaticConfig from "../../../keystatic.config";

type Size = { width: number; height: number };

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Усі картинки тексту: їхні адреси лежать у вузлах `image` дерева Markdoc, у тому порядку, як у адмінці. */
function collectImageSrcs(node: Node): string[] {
  const srcs: string[] = [];
  for (const n of node.walk()) {
    if (n.type === "image" && typeof n.attributes.src === "string") srcs.push(n.attributes.src);
  }
  return srcs;
}

/** Справжні розміри картинки з `public/`. Не вдалося прочитати (чужа адреса, немає файла) — `null`. */
async function readSize(src: string): Promise<Size | null> {
  if (!src.startsWith("/") || src.startsWith("//")) return null;
  const publicDir = path.join(process.cwd(), "public");
  const file = path.join(publicDir, src);
  if (!file.startsWith(publicDir + path.sep)) return null;
  try {
    const { width, height } = imageSize(await readFile(file));
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}

/**
 * Картинка в тексті. Пропорції невідомі наперед, тому ширина залежить від них:
 * горизонтальна — на всю колонку, майже квадратна — до `max-w-xl`, вертикальна — до `max-w-sm`.
 * Вистачає висоти `h-auto`: розмір місця резервується з width/height, стрибка верстки немає.
 * Якщо розміру не знайти, картинка лежить у рамці `aspect-video` і вписується цілою (`object-contain`).
 */
function BodyImage({ src, alt, size }: { src: string; alt: string; size: Size | null }) {
  const unoptimized = src.toLowerCase().endsWith(".svg");
  if (!size) {
    return (
      <span className="relative block aspect-video w-full overflow-hidden border-2 border-line bg-line">
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 768px, 100vw" unoptimized={unoptimized} className="object-contain" />
      </span>
    );
  }
  const ratio = size.width / size.height;
  const width = ratio >= 1.3 ? "w-full" : ratio > 0.85 ? "w-full max-w-xl" : "w-full max-w-sm";
  return (
    <Image
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      sizes="(min-width: 768px) 768px, 100vw"
      unoptimized={unoptimized}
      className={`h-auto ${width} border-2 border-line bg-line`}
    />
  );
}

const textClass = "font-sans text-lead text-ink";
const linkClass =
  "underline decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function isImage(node: RenderableTreeNode): node is Tag {
  return Tag.isTag(node) && node.name === "img";
}

/**
 * Дерево Markdoc → розмітка з токенами дизайн-системи. Блоки йдуть у тому порядку, як у файлі.
 * `h1` з тексту стає `h2`: `h1` на сторінці вже є (назва кейса).
 */
function render(node: RenderableTreeNode, sizes: Map<string, Size | null>, key: string | number): ReactNode {
  if (node === null || typeof node === "boolean" || node === undefined) return null;
  if (typeof node === "string" || typeof node === "number") return node;
  if (Array.isArray(node)) return node.map((child, i) => render(child, sizes, i));
  if (!Tag.isTag(node)) return null;

  const children = node.children.map((child, i) => render(child, sizes, i));
  switch (node.name) {
    case "article":
      // Корінь документа: без власної обгортки, блоки лягають у колонку WorkBody.
      return children;
    case "p": {
      // Абзац, у якому лише картинка, стає самою картинкою: блок не можна класти в <p>.
      const only = node.children.length === 1 ? node.children[0] : null;
      if (only && isImage(only)) return render(only, sizes, key);
      return (
        <p key={key} className={textClass}>
          {children}
        </p>
      );
    }
    case "img": {
      const src = String(node.attributes.src ?? "");
      return <BodyImage key={key} src={src} alt={String(node.attributes.alt ?? "")} size={sizes.get(src) ?? null} />;
    }
    case "h1":
    case "h2":
      return (
        <h2 key={key} className="pt-4 font-mono text-headline text-ink">
          {children}
        </h2>
      );
    case "h3":
    case "h4":
    case "h5":
    case "h6":
      return (
        <h3 key={key} className="pt-2 font-mono text-heading text-ink">
          {children}
        </h3>
      );
    case "ul":
      return (
        <ul key={key} className={`${textClass} list-disc pl-6`}>
          {children}
        </ul>
      );
    case "ol":
      return (
        <ol key={key} className={`${textClass} list-decimal pl-6`}>
          {children}
        </ol>
      );
    case "li":
      return <li key={key}>{children}</li>;
    case "strong":
      return <strong key={key}>{children}</strong>;
    case "em":
      return <em key={key}>{children}</em>;
    case "a":
      return (
        <a key={key} href={String(node.attributes.href ?? "")} className={linkClass}>
          {children}
        </a>
      );
    case "blockquote":
      return (
        <blockquote key={key} className="border-l-2 border-accent pl-4 text-ink-muted">
          {children}
        </blockquote>
      );
    case "hr":
      return <hr key={key} className="border-t-2 border-line" />;
    case "br":
      return <br key={key} />;
    default:
      // Невідомий тег (наприклад, інлайн-код): показуємо вміст без власної розмітки.
      return <span key={key}>{children}</span>;
  }
}

/**
 * Текст кейса: абзаци й картинки в тому порядку, як у адмінці. Читає markdoc із Keystatic і сам знаходить розміри картинок.
 * `use cache`: читання файлів — незакешовані дані; результат (готова розмітка) кладемо в кеш і беремо в статичну оболонку.
 */
export async function WorkBody({ slug }: { slug: string }) {
  "use cache";
  contentCacheLife();
  if (!slugPattern.test(slug)) return null;
  const entry = await createReader(process.cwd(), keystaticConfig).collections.work.read(slug);
  if (!entry || entry.draft) return null;
  const { node } = await entry.body();

  const srcs = [...new Set(collectImageSrcs(node))];
  const sizes = new Map(await Promise.all(srcs.map(async (src) => [src, await readSize(src)] as const)));

  const tree = Markdoc.transform(node);
  return <div className="flex max-w-3xl flex-col gap-6">{render(tree, sizes, "body")}</div>;
}
