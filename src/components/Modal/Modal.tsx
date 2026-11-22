"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

export interface ModalProps {
  /** Чи відкрите вікно. */
  open: boolean;
  /** Викликається, коли вікно закривають: хрестиком, клавішею Escape або кліком поза вікном. */
  onClose: () => void;
  /** Заголовок вікна. Він же доступна назва діалогу для скрінрідера. */
  title: string;
  /** Підзаголовок під заголовком. */
  description?: ReactNode;
  /** Картинка ліворуч від заголовка, наприклад аватар. */
  media?: ReactNode;
  /** Вміст вікна. Монтується лише у відкритому вікні, тож при кожному відкритті він починається з нуля. */
  children: ReactNode;
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Модальне вікно на нативному `<dialog>` (`showModal`): фокус лишається всередині вікна,
 * Escape закриває, після закриття фокус повертається на кнопку, що відкрила вікно.
 * Сторінка під вікном затемнена й не прокручується. 375: вікно на всю ширину з полями 16px;
 * від 768: ширина до 576px по центру.
 */
export function Modal({ open, onClose, title, description, media, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  // Відкриваємо й закриваємо нативним API, щоб браузер сам тримав фокус і шар поверх сторінки.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onClick={(event) => {
        // Клік по затемненню (поза карткою вікна) закриває вікно.
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-y-auto bg-transparent p-4 text-ink backdrop:bg-ink/60 open:flex open:flex-col md:p-8"
    >
      <div className="mx-auto my-auto flex w-full max-w-xl flex-col gap-6 rounded-card border-2 border-ink bg-canvas p-4 md:p-8">
        <div className="flex items-start gap-4">
          {media}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h2 id={titleId} className="font-mono text-heading text-ink">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="font-sans text-body text-ink-muted">
                {description}
              </p>
            )}
          </div>
          {/* Поле натискання 44×44: іконка 20px і відступи по 12px. */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити"
            className={`-mt-3 -mr-3 shrink-0 cursor-pointer rounded-control p-3 text-ink hover:text-accent ${focusRing}`}
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
        {open && children}
      </div>
    </dialog>
  );
}
