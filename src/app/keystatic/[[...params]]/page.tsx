// Адмінка не має миттєвої навігації сторінок сайту: вимикаємо перевірку (Cache Components).
export const instant = false;

export function generateStaticParams() {
  return [{ params: [] }];
}

export default function Page() {
  return null;
}
