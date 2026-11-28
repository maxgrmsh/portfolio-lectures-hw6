@AGENTS.md

# Портфоліо Максима Гармаша

## Стек

Next.js 16 (App Router) + TypeScript + Tailwind v4. Storybook 10 (`@storybook/nextjs-vite`) для компонентів.
Макет: Figma «HW-1 Example».

## Токени

Єдине джерело значень — блок `@theme` у `src/app/globals.css`. Шрифти — `src/app/fonts.ts` (next/font).
Перегляд усіх токенів: Storybook, `Foundations/Tokens` (`src/design-system/Tokens.mdx`).
Ролі кольору: `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`. Розміри тексту: `text-display` (h1), `text-headline` (заголовки секцій головної), `text-heading`, `text-lead`, `text-body`, `text-title`, `text-button`, `text-label`, `text-caption`, `text-hand`. Радіуси `rounded-control`, `rounded-card` (обидва 0). Відступи в компонентах — лише кроки 2, 3, 4, 6, 8. Для розкладки сторінок є ще `max-w-page` (1224px) і `section` (72px: `gap-section`, `pt-section`); у компонентах їх не використовуйте. Повні правила — у скілі `.claude/skills/storybook/SKILL.md`, розділ «Токени системи».

## Правила

- Одна гілка `main`; кожен пуш у `main` публікує сайт.
- Ширини курсу → префікси Tailwind: 375 — без префікса, 768 — md:, 1024 — lg:, 1440 — xl: (діє від 1280). sm: і 2xl: не використовуємо.
- Жодних hex, класів поза `@theme` і значень у квадратних дужках.
- Шапка і футер — лише в `src/app/(site)/layout.tsx` (кореневий layout сайту), сторінки їх не повторюють. Адмінка `/keystatic` має власний кореневий layout `src/app/(admin)/layout.tsx` без шапки, футера й сітки.
- Секції головної — `src/components/sections/`: це частини сторінки, не компоненти системи. Лише в них (і в `src/app`) можна `max-w-page` і `section`. Шапка секції — `SectionHeader` (номер, мітка, заголовок).

## Компоненти

Лежать у `src/components/<Назва>/`: компонент і історія `<Назва>.stories.tsx` з описом для docs.

- `Button` — кнопка або посилання-кнопка: `primary` (accent) і `secondary` (межа ink-muted), розміри `md` і `lg`, вимкнений стан з поясненням `disabledReason`.
- `TextField` — текстове поле з підписом над ним: помилка з іконкою й текстом danger (з прихованим префіксом «Помилка:»), підказка, вимкнений стан; `multiline` — багаторядкове, `autoComplete`, власний `id`.
- `WorkCard` — картка роботи: службовий рядок (номер / кейс, рік), обкладинка, роль, назва, опис, теги, «Читати кейс →»; рамка ink, на наведенні accent і підйом на 8px; уся картка — посилання. `variant="featured"` — велика картка (від 1024 обкладинка ліворуч) для першої роботи на /work. Сітку збирає `sections/WorkList.tsx`.
- `Nav` — навігація: ім'я-логотип → `/`, пункти «Роботи» → `/work`, «Про мене» → `/about` і «Контакти» → `/contact`, кнопка праворуч (`ctaHref` або `onCtaClick`; на сайті «Написати» відкриває вікно заявки). Активну сторінку визначає сам через `usePathname` (`aria-current="page"`), пропа `current` немає. До 1024px (375 і 768) пункти за кнопкою «Меню» (disclosure: `aria-expanded`, `aria-controls`, `hidden`, Escape повертає фокус на кнопку, закривається при зміні адреси й після кліку на пункт); поле натискання кнопки й пунктів не менше 44×44. `app/(site)/layout.tsx` серверний: клієнтські частини шапки — у `Nav.tsx` і `sections/SiteHeader.tsx`. Історії Nav: `parameters.nextjs.appDirectory: true` і `navigation.pathname`.
- `Modal` — модальне вікно на нативному `<dialog>`: заголовок, підзаголовок, картинка ліворуч, хрестик 44×44; Escape і клік по затемненню закривають, фокус повертається на кнопку. Вміст монтується лише у відкритому вікні.

## Форма заявки

- Форма — `src/components/sections/ContactForm.tsx` (клієнтський компонент, `useActionState`), секція `#contact`. Та сама форма стоїть на `/contact` і у вікні заявки (`ContactDialog.tsx`: `ContactDialogProvider` у layout, `ContactDialogButton` для кнопок, `useContactDialog`). Друга форма на сторінці бере інший `idPrefix` (у вікні — `dialog`), щоб `id` полів не повторювались.
- Серверна функція — `src/app/actions/contact.ts` (`sendContact`): перевіряє поля й поле-пастку `hp_check`, повертає введені значення разом із помилками, надсилає лист через Resend (`onboarding@resend.dev`, `replyTo` — пошта відвідувача, простий текст).
- Ключ — у змінній `RESEND_API_KEY`, пошта отримувача — `CONTACT_EMAIL`: обидві в `.env.local` (вставляє власник сам) і на Vercel (Production). Клієнт Resend створюється всередині функції.
- Будь-яка помилка надсилання — повідомлення про збій і `console.error` на сервері, не успіх.
- Файли `.env*` не читаємо й не відкриваємо: ні інструментом читання, ні командами.

## Картинки

Картинки компонентів імпортуються статично з `src/assets/` (`import cover from "@/assets/cases/training.jpg"`). Файли з `public/` у Storybook недоступні: `staticDirs` навмисно вимкнено, бо Storybook збирається в `public/storybook`.

## CMS Keystatic

- Пакети: `@keystatic/core` і `@keystatic/next`. Сховище залежить від середовища: `npm run dev` — локальні файли (`kind: "local"`), збірка й живий сайт (`NODE_ENV=production`) — GitHub (`kind: "github"`, репозиторій `maxgrmsh/portfolio-lectures-hw6`), збереження одразу в `main`, без гілок (`branchPrefix` не задаємо, «New branch» не користуємося). Змінні (значення вставляє власник у Vercel, не в код): `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`; callback у GitHub App: `https://portfolio-lectures-hw6.vercel.app/api/keystatic/github/oauth/callback`. Обробник API створюється під час запиту, щоб збірка проходила без цих змінних.
- Конфіг — `keystatic.config.ts` у корені. Адмінка — `/keystatic` (англійською), API — `src/app/api/keystatic/[...params]/route.ts`, обгортка адмінки — `src/app/keystatic/`.
- Колекція «Work» (кейси): кожен кейс — тека `src/content/work/<slug>/` з `index.mdoc` (поля й текст кейсу). Поля: `title` + `slug` (латиниця), `role`, `year`, `order` (за замовчуванням 1), `tags`, `summary`, `cover`, `coverAlt`, `body` (текст з картинками, markdoc), `draft` (за замовчуванням ні), `ogImage` (1200×630).
- Картинки кейсу (обкладинка, OG, вставлені в текст) лежать у `public/images/work/<slug>/` (Keystatic сам додає теку `<slug>`, плейсхолдера `{slug}` немає) і віддаються як `/images/work/<slug>/…`.
- Читання кейсів у коді — через `@keystatic/core/reader` (`createReader`) лише в `src/lib/work.ts` (`getPublishedWorks`, `getPublishedWork`); чернетки (`draft: true`) відвідувачам не показуємо ні в списку, ні за прямою адресою (404); власник бачить їх у режимі превʼю (нижче). Сторінки: `/work` (список) і `/work/[slug]` (кейс; текст — `sections/WorkBody.tsx`, картинки з реальними розмірами через `image-size`). Читання файлів загорнуте в `use cache` (Cache Components).
- Адмінка живе в окремій групі `app/(admin)` з власним кореневим layout: без шапки, футера й фонової сітки сайту, на весь екран. Перехід між сайтом і `/keystatic` — повне завантаження сторінки.

## Превʼю чернеток

- Draft Mode Next: вмикає `GET /api/preview?slug=<slug>` (`src/app/api/preview/route.ts`), це пункт «Preview» у меню запису в Keystatic (`previewUrl` колекції `work`); вимикає кнопка «Вийти з превʼю» на плашці (`sections/PreviewBanner.tsx`, у `(site)/layout.tsx` в `Suspense`, серверна дія `disable()`).
- Захист: у GitHub-режимі потрібна кукі входу в адмінку `keystatic-gh-access-token`, а токен перевіряється через GitHub API на право запису в репозиторій (`tokenCanWrite`). Окремого PAT і секрету в адресі немає. Локально (`npm run dev`) превʼю вмикається без входу.
- Дані: `src/lib/preview.ts` (`getPreviewSession`). У превʼю кейс читається без `use cache`: у GitHub-режимі з гілки `main` через GitHub API (`createGitHubReader`, токен із кукі), тож збережене в адмінці видно ще до деплою; картинки з GitHub віддає `/api/preview/image`. Списки («Роботи», головна, «Інші роботи») лишаються опублікованими. `use cache`-функції викликають лише без превʼю: `cookies()` у них заборонені.
- Кукі `__prerender_bypass` змінюється з кожним деплоєм: після нового деплою превʼю треба відкрити знову.

## Скіли проєкту

- `storybook` — історії й документація компонентів, налаштування й збірка Storybook.
- `vercel` — превʼю й продакшн-деплой. Продакшн, пуш і злиття в `main` лише після «так» у чаті.

## Посилання

- План сайту: `docs/plan.html`.
- Спільне для всіх сторінок (навігація, футер): `docs/layout.md`.
- Опис головної сторінки (секції, `id`, поведінка на 375, 768, 1024, 1440): `docs/homepage.md`.
- Опис сторінки «Контакти» (`/contact`: секції, `id`, поведінка на 375, 768, 1024, 1440): `docs/contact.md`.
- Опис сторінки «Про мене» (секції, `id`, поведінка на 375, 768, 1024, 1440): `docs/about.md`.
- Storybook: `/storybook` на живому сайті.
