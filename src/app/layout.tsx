import type { Metadata } from "next";
import { Nav } from "@/components/Nav/Nav";
import { Footer } from "@/components/sections/Footer";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Максим Гармаш — портфоліо",
  description:
    "AI-автоматизація рутинних процесів для медіа й невеликих команд.",
};

// Пункти меню ведуть на якорі секцій головної; початковий «/» дозволяє працювати з будь-якої сторінки.
const navItems = [
  { label: "Як я працюю", href: "/#process" },
  { label: "Про мене", href: "/#about" },
  { label: "Контакти", href: "/#contact" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables}>
      <body>
        <div className="min-h-dvh bg-grid px-4 md:px-8">
          <div className="mx-auto w-full max-w-page">
            <header id="nav">
              <Nav items={navItems} ctaLabel="Написати" ctaHref="/#contact" />
            </header>
            {children}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
