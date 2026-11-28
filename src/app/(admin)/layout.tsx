import type { Metadata } from "next";
import "../globals.css";

// Окремий кореневий layout для адмінки: без шапки, футера, фонової сітки й вікна заявки.
// Перехід між сайтом і /keystatic — повне завантаження сторінки (так працюють кілька кореневих layout).
export const metadata: Metadata = {
  title: "Адмінка",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
