import { cookies, draftMode } from "next/headers";
import { GITHUB_TOKEN_COOKIE, fetchRepoFile, workImagePattern } from "@/lib/preview";

const types: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  avif: "image/avif",
};

/**
 * Картинки кейсів у превʼю. Щойно збережений файл лежить у GitHub, але ще не в деплої (`public/` збирається
 * під час деплою), тож віддаємо його звідти. Лише для ввімкненого превʼю й лише `/images/work/<slug>/<файл>`.
 * SVG не віддаємо: він міг би нести скрипти з нашого домену.
 */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "";
  const type = types[path.split(".").pop()?.toLowerCase() ?? ""];
  if (!workImagePattern.test(path) || !type) return new Response("Not found", { status: 404 });

  if (!(await draftMode()).isEnabled) return new Response("Not found", { status: 404 });
  const token = (await cookies()).get(GITHUB_TOKEN_COOKIE)?.value;
  if (!token) return new Response("Not found", { status: 404 });

  const file = await fetchRepoFile(`public${path}`, token).catch(() => null);
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(file, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
