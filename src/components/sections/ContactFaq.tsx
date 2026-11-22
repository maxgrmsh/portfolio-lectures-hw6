import { ContactDialogButton } from "./ContactDialog";
import { SectionHeader } from "./SectionHeader";

const questions = [
  {
    q: "Чи потрібне готове ТЗ?",
    a: "Ні. Опишіть, який процес з'їдає час і скільки людей у ньому: цього досить для першої розмови.",
  },
  {
    q: "З чого починається робота?",
    a: "Розбираю ваш процес і шукаю кроки, які щодня повторюються руками. Потім автоматизую один процес, а не все одразу, щоб команда побачила результат за тиждень-два.",
  },
  {
    q: "Чи можна замовити лекцію чи воркшоп для команди?",
    a: "Так. Я навчаю журналістів на тренінгах ЦЕДЕМ і веду курси в GoIT та Neoversity. Можу провести лекцію чи воркшоп і для вашої команди.",
  },
  {
    q: "Ви програміст?",
    a: "Ні, професійно кодити не вмію. Але збираю робочі інструменти з AI та агентами й пояснюю команді, як вони працюють.",
  },
  {
    q: "Кому лишаються рішення після автоматизації?",
    a: "Людям. Агенти беруть на себе рутину, а команда ставить задачі й ухвалює рішення.",
  },
  {
    q: "Чи покажете роботи для інших клієнтів?",
    a: "Клієнтів, яких я консультував, не називаю без їхнього дозволу. Публічні роботи з'являться на сайті окремим розділом.",
  },
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Часті питання (id: contact-faq). Опис — docs/contact.md, розділ «Часті питання».
 * Кожне питання — нативний <details>: відкривається мишею, Enter і пробілом.
 * 375 і 768: вступ і кнопка над списком; від 1024: вступ ліворуч (4 колонки), список праворуч (8 колонок).
 */
export function ContactFaq() {
  return (
    <section id="contact-faq" aria-labelledby="contact-faq-title" className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader id="contact-faq-title" index="04" label="Питання" title="Часті питання" />
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col items-stretch gap-6 md:items-start lg:col-span-4">
          <p className="font-sans text-lead text-ink-muted">
            Що зазвичай питають перед першою розмовою. Не знайшли свого — напишіть напряму.
          </p>
          <ContactDialogButton variant="secondary">Поставити питання</ContactDialogButton>
        </div>
        <ul className="flex flex-col lg:col-span-8">
          {questions.map((item, i) => (
            <li key={item.q} className="border-b-2 border-line first:border-t-2">
              <details className="group">
                <summary
                  className={`flex cursor-pointer items-baseline gap-4 rounded-control py-4 font-mono text-heading text-ink hover:text-accent ${focusRing}`}
                >
                  <span className="shrink-0 font-mono text-caption text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">{item.q}</span>
                  {/* Плюс стає хрестиком, коли питання відкрите. */}
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 self-center group-open:rotate-45" fill="none">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </summary>
                <p className="pb-6 font-sans text-lead text-ink-muted md:pl-8">{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
