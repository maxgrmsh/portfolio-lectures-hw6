import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import brandSystem from "@/assets/cases/brand-system.jpg";
import figmaPlugin from "@/assets/cases/figma-plugin.jpg";
import training from "@/assets/cases/training.jpg";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи для списку кейсів: службовий рядок (номер і рік), обкладинка, роль, назва, опис, теги й «Читати кейс →». Уся картка — одне посилання, тож у фокус потрапляє один раз.

**Параметри**: \`href\`, \`title\`, \`description\`, \`cover\` (статичний імпорт картинки або адреса з \`public/\`), \`coverAlt\` (\`""\`), \`index\`, \`role\`, \`year\`, \`tags\`, \`variant\` (\`default\` | \`featured\`), \`headingLevel\` (\`h3\` | \`h2\`). Усе, крім \`href\` і \`title\`, необовʼязкове: порожнє поле не лишає порожнього місця.

**Варіанти**
- \`default\` — вертикальна картка для сітки. Картки в ряду однакової висоти, «Читати кейс» притиснуте донизу.
- \`featured\` — велика картка для першої роботи на /work: до 1024 як звичайна, від 1024 обкладинка ліворуч, текст праворуч, назва \`text-headline\`.

**Обкладинка**: заповнює рамку \`aspect-cover\` (\`object-cover\`), тож картинка будь-яких пропорцій не змінює висоту картки. Без \`cover\` лишається порожня рамка \`line\`.

**Стани**
- Звичайна: рамка \`ink\` 2px, поверхня \`surface\`.
- Наведення: рамка й стрілка стають \`accent\`, картка піднімається на 8px, картинка трохи збільшується. З \`prefers-reduced-motion\` руху немає.
- Фокус (Tab): контур \`ink\` 2px навколо всієї картки з відступом.

**Токени**: \`ink\`, \`ink-muted\`, \`accent\`, \`line\`, \`surface\`; \`font-mono\` + \`text-heading\` / \`text-headline\` (назва), \`text-caption\` (службовий рядок, роль, теги), \`text-label\` (Читати кейс), \`font-sans\` + \`text-body\` / \`text-lead\` (опис); \`rounded-card\`; \`aspect-cover\`.

**Коли використовувати**: роботи на /work, на головній і в «Інших роботах» під кейсом. **Коли ні**: для виступів чи новин без обкладинки.

**Як взяти в код**
\`\`\`tsx
import { WorkCard } from "@/components/WorkCard/WorkCard";
import training from "@/assets/cases/training.jpg";

<WorkCard
  href="/work/training-cedem"
  index="01"
  title="Тренінг для редакцій ЦЕДЕМ"
  role="Дизайнер і тренер"
  year={2025}
  tags={["AI", "редакції"]}
  description="як прибрати рутину з роботи журналіста"
  cover={training}
/>
\`\`\`
`;

const covers = { training, brandSystem, figmaPlugin };

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    cover: { control: "select", options: Object.keys(covers), mapping: covers },
    href: { control: "text" },
    index: { control: "text" },
    role: { control: "text" },
    year: { control: "number" },
    tags: { control: "object" },
    variant: { control: "inline-radio", options: ["default", "featured"] },
    headingLevel: { control: "inline-radio", options: ["h3", "h2"] },
  },
  args: {
    href: "#",
    index: "01",
    title: "Тренінг для редакцій ЦЕДЕМ",
    role: "Дизайнер і тренер",
    year: 2025,
    tags: ["AI", "редакції", "навчання"],
    description: "як прибрати рутину з роботи журналіста",
    cover: training,
    coverAlt: "",
    variant: "default",
  },
  render: (args) => (
    <div className={args.variant === "featured" ? "max-w-page" : "max-w-sm"}>
      <WorkCard {...args} />
    </div>
  ),
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
