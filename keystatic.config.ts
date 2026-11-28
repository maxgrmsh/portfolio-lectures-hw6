import { collection, config, fields } from "@keystatic/core";

// Збірка й живий сайт (NODE_ENV=production): адмінка пише кейси прямо в GitHub, у гілку main.
// Гілок не створюємо: branchPrefix не задаємо, а в адмінці не натискаємо «New branch».
// Локально (npm run dev): кейси — файли в теці проєкту, без входу в GitHub.
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає GitHub-режим і локально: так створюється GitHub App (екран App setup працює лише в dev).
export const isGithubStorage =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

/** Репозиторій з кейсами: сюди пише адмінка, звідси читає превʼю чернеток. */
export const GITHUB_REPO = "maxgrmsh/portfolio-lectures-hw6";

export default config({
  storage: isGithubStorage ? { kind: "github", repo: GITHUB_REPO } : { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*/",
      slugField: "title",
      entryLayout: "content",
      format: { contentField: "body" },
      columns: ["order", "draft"],
      // Пункт «Preview» у меню запису (кнопка «…» поруч із Save): відкриває в новій вкладці сайт у режимі превʼю чернеток.
      previewUrl: "/api/preview?slug={slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Case name, e.g. «Тренінг для редакцій ЦЕДЕМ».",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug (web address)",
            description:
              "Latin letters, digits and hyphens only, e.g. training-cedem. It becomes the case address and cannot be changed later without breaking links.",
            // Автогенерації немає: слаг вписуєте самі.
            generate: () => "",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Use only lowercase Latin letters, digits and single hyphens (e.g. training-cedem).",
              },
            },
          },
        }),
        role: fields.text({
          label: "Your role",
          description: "e.g. Дизайнер і тренер",
        }),
        year: fields.integer({
          label: "Year",
          description: "e.g. 2025",
          validation: { min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Order on the site",
          description: "1 goes first, 2 second, and so on.",
          defaultValue: 1,
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Short words, e.g. AI, редакції, навчання.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description: "One line for the case card.",
          validation: { length: { max: 160 } },
        }),
        cover: fields.image({
          label: "Cover image",
          description: "Image for the case card and the top of the case page.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description:
            "Say in a few words what is in the picture, for screen readers. e.g. Учасники тренінгу за ноутбуками.",
        }),
        body: fields.markdoc({
          label: "Case text",
          description:
            "Write paragraphs and insert pictures between them (the + button or drag a file in).",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Draft (hide from the site)",
          description: "Tick it while the case is not ready.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Social share image (OG)",
          description:
            "Picture shown when the link is shared. Exactly 1200×630 px, JPG or PNG.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
      },
    }),
  },
});
