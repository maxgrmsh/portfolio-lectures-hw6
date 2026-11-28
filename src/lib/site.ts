/** Ім'я сайту для заголовків і соцмереж. */
export const SITE_NAME = "Максим Гармаш";

/** Адреса бойового сайту без слеша. Vercel сам підставляє VERCEL_PROJECT_PRODUCTION_URL (домен без https://). */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portfolio-lectures-hw6.vercel.app";

/** Спільна картинка для шерингу (1200×630, JPG): лежить у public/, її беруть сторінки без власної OG-картинки. */
export const DEFAULT_OG_IMAGE = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Максим Гармаш — AI-автоматизація рутинних процесів для медіа й невеликих команд",
};
