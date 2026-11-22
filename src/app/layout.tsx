import type { Metadata } from "next";
import { ContactDialogProvider } from "@/components/sections/ContactDialog";
import { Footer } from "@/components/sections/Footer";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Максим Гармаш — портфоліо",
  description:
    "AI-автоматизація рутинних процесів для медіа й невеликих команд.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables}>
      <body>
        {/* Вікно заявки спільне для всіх сторінок: його відкриває «Написати» в шапці й кнопки заклику. */}
        <ContactDialogProvider>
          <div className="min-h-dvh bg-grid px-4 md:px-8">
            <div className="mx-auto w-full max-w-page">
              <SiteHeader />
              {children}
              <Footer />
            </div>
          </div>
        </ContactDialogProvider>
      </body>
    </html>
  );
}
