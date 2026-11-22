import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Button } from "@/components/Button/Button";
import { Modal } from "./Modal";

const description = `
Модальне вікно на нативному \`<dialog>\` (\`showModal\`). На сайті в ньому форма заявки: його відкривають кнопка «Написати» в шапці й кнопки заклику на сторінках.

**Поведінка**
- Відкривається поверх сторінки, сторінка під ним затемнена (\`ink\`, 60%) і не прокручується.
- Фокус переходить у вікно й не виходить за його межі, поки воно відкрите.
- Закривається хрестиком, клавішею Escape або кліком по затемненню. Після закриття фокус повертається на кнопку, що відкрила вікно.
- Вміст монтується лише у відкритому вікні: форма щоразу починається з порожніх полів.

**Параметри**: \`open\`, \`onClose\`, \`title\` (заголовок і доступна назва діалогу), \`description\` (підзаголовок), \`media\` (картинка ліворуч від заголовка, наприклад аватар), \`children\` (вміст).

**Розміри**: 375 — на всю ширину з полями 16px; від 768 — до 576px по центру (\`max-w-xl\`). Хрестик має поле натискання 44×44 (іконка 20px і відступи по 12px).

**Токени**: \`canvas\` (фон), \`ink\` (рамка 2px, затемнення, текст), \`ink-muted\` (підзаголовок), \`accent\` (наведення на хрестик); \`font-mono\` + \`text-heading\` (заголовок), \`text-body\` (підзаголовок); \`rounded-card\`.

**Коли використовувати**: коротка дія, після якої людина лишається на тій самій сторінці (заявка, питання). **Коли ні**: для довгого вмісту, який варто мати за власною адресою.

**Якщо форма у вікні стоїть на сторінці, де вже є та сама форма**, передайте їй інший \`idPrefix\` (на сайті — \`dialog\`), щоб \`id\` полів не повторювались.

**Як взяти в код**
\`\`\`tsx
import { Modal } from "@/components/Modal/Modal";

const [open, setOpen] = useState(false);
<Button onClick={() => setOpen(true)}>Написати</Button>
<Modal open={open} onClose={() => setOpen(false)} title="Розкажіть про задачу">
  …
</Modal>
\`\`\`
`;

function ModalDemo({ title, description }: { title: string; description?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-start gap-4">
      <Button onClick={() => setOpen(true)}>Відкрити вікно</Button>
      <Modal open={open} onClose={() => setOpen(false)} title={title} description={description}>
        <p className="font-sans text-body text-ink">
          Тут вміст вікна, наприклад форма заявки. Закрийте вікно хрестиком, клавішею Escape або кліком по затемненню.
        </p>
      </Modal>
    </div>
  );
}

const meta = {
  title: "Components/Modal",
  component: ModalDemo,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: { description: { component: description } },
  },
  args: {
    title: "Розкажіть про задачу",
    description: "Можна без готового ТЗ: опишіть, який процес з'їдає час і скільки людей у ньому.",
  },
} satisfies Meta<typeof ModalDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
