import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Nav } from "./Nav";

const items = [
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

const description = `
Навігація сайту: ім'я (логотип) зліва, пункти меню й кнопка праворуч. Від 1024px пункти стоять у рядок, кнопки меню немає. До 1024px (375 і 768) лишається ім'я зліва й кнопка «Меню» справа; меню відкривається панеллю поверх контенту, сторінка під нею не зсувається.

**Параметри**: \`items\` (список \`{ label, href }\`), \`ctaLabel\`, \`ctaHref\` (адреса кнопки) або \`onCtaClick\` (дія кнопки, наприклад відкрити вікно заявки; має перевагу над адресою), \`defaultOpen\` (\`false\`, лише для перегляду). Активний пункт компонент визначає сам через \`usePathname\` з \`next/navigation\`: окремого пропа немає. Ім'я зліва веде на \`/\` і стає активним на головній.

**Стани пункту**
- Звичайний: \`ink\`, моноширинний, великими літерами.
- Наведення: підкреслення \`ink-muted\`.
- Фокус (Tab): контур \`ink\` 2px з відступом.
- Активний: жирний і підкреслення \`accent\`, на посиланні \`aria-current="page"\`. Відрізняється не лише кольором, а й жирністю.

**Кнопка «Меню»** (патерн disclosure): елемент \`button\` з назвою «Меню», \`aria-expanded\` \`false\`/\`true\` (іконка перемикається за ним), \`aria-controls\` з id списку пунктів. Закрите меню сховане атрибутом \`hidden\`, тож Tab не заходить у його пункти. Enter і пробіл відкривають і закривають; Tab і Shift+Tab ходять по пунктах; Escape закриває й повертає фокус на кнопку. Меню закривається при зміні адреси і після натискання будь-якого пункту, зокрема пункту поточної сторінки. Без \`role="menu"\` і \`role="menuitem"\`.

**Поле натискання**: кнопка «Меню» і кожен пункт відкритого меню не менші за 44×44 px; поле дають відступи системи (кроки 3 і 4), іконка лишається 16px.

**Історії в Storybook**: параметр \`parameters.nextjs.appDirectory: true\` вимкнено за замовчуванням, а без нього \`usePathname\` в історії не працює. Поточну адресу задає \`parameters.nextjs.navigation.pathname\`: історії «Головна», «Про мене», «Контакти» показують активний пункт, а «Меню відкрите» й «Меню закрите» — панель на вузькому екрані (оберіть Viewport → Small mobile).

**Токени**: \`ink\`, \`ink-muted\`, \`accent\`, \`canvas\` (фон панелі); \`font-mono\` + \`text-label\` (пункти), \`text-heading\` (ім'я); \`rounded-control\`, \`rounded-card\` (панель).

**Розміщення**: компонент має \`z-20\`, щоб панель лягала поверх сторінки. Ставте його в шапку \`app/layout.tsx\` без \`overflow-hidden\` у батьків, інакше панель обріжеться. Кнопка праворуч — компонент Button (\`secondary\`).

**Коли використовувати**: один раз угорі кожної сторінки. **Коли ні**: для посилань усередині тексту чи футера.

**Як взяти в код**
\`\`\`tsx
import { Nav } from "@/components/Nav/Nav";

<Nav
  items={[{ label: "Про мене", href: "/about" }, { label: "Контакти", href: "/contact" }]}
  ctaLabel="Написати"
  ctaHref="/#contact"
/>
\`\`\`
`;

const meta = {
  title: "Components/Nav",
  component: Nav,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    // Без appDirectory usePathname в історії не працює.
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
    docs: { description: { component: description } },
  },
  argTypes: {
    defaultOpen: { control: "boolean" },
    items: { control: "object" },
  },
  args: {
    items,
    ctaLabel: "Написати",
    ctaHref: "/#contact",
    defaultOpen: false,
  },
  // key: щоб перемикач defaultOpen одразу відкривав чи закривав меню.
  // Під навігацією — шматок тексту, щоб було видно: панель лягає поверх, а не зсуває його.
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Nav key={String(args.defaultOpen)} {...args} />
      <p className="font-sans text-body text-ink-muted">
        Вміст сторінки під навігацією. Відкрите меню на вузькому екрані лягає поверх цього тексту.
      </p>
    </div>
  ),
} satisfies Meta<typeof Nav>;

export default meta;
type Story = StoryObj<typeof meta>;

const at = (pathname: string, defaultOpen: boolean): Story => ({
  args: { defaultOpen },
  parameters: { nextjs: { appDirectory: true, navigation: { pathname } } },
});

/** Перегляд з перемикачами: адресу задає параметр історії, меню відкриває `defaultOpen`. */
export const Playground: Story = {};

/** Адреса `/`: активне ім'я зліва. */
export const Home: Story = at("/", false);
/** Адреса `/about`: активний пункт «Про мене». */
export const About: Story = at("/about", false);
/** Адреса `/contact`: активний пункт «Контакти». */
export const Contact: Story = at("/contact", false);
/** Вузький екран, меню закрите: ім'я й кнопка «Меню». */
export const MenuClosed: Story = at("/about", false);
/** Вузький екран, меню відкрите на `/contact`: активний пункт «Контакти». */
export const MenuOpen: Story = at("/contact", true);
