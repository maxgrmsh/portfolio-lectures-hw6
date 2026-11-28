import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDialogProvider } from "@/components/sections/ContactDialog";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { Footer } from "@/components/sections/Footer";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import { fontVariables } from "../fonts";
import "../globals.css";

const siteTitle = `${SITE_NAME} — портфоліо`;
const siteDescription = "Продуктовий і бренд-дизайнер: застосунки, айдентика, дизайн-системи й сайти.";

// Next не зливає openGraph і twitter між layout і сторінкою: сторінка, що задає свій openGraph, замінює цей цілком.
// Тому сторінки з власним openGraph (кейси) самі повторюють siteName, locale і картинку за замовчуванням.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "uk_UA",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={fontVariables}>
      <body>
        {/* Вікно заявки спільне для всіх сторінок: його відкриває «Написати» в шапці й кнопки заклику. */}
        <ContactDialogProvider>
          {/* Плашка превʼю читає кукі запиту, тож стоїть у Suspense: статична оболонка сторінок лишається. */}
          <Suspense fallback={null}>
            <PreviewBanner />
          </Suspense>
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
