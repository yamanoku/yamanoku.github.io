import siteContent from "../../../src/data/site-content.json";

export type PortfolioLang = "ja" | "en";

const translations = siteContent.translations;

export const copy = {
  ja: {
    title: "ポートフォリオ",
    description: translations.ja["sites.portfolio"],
    lead: translations.ja["sites.portfolio"],
    portfolio_related: translations.ja["portfolio.related"],
    github: translations.ja["portfolio.github"],
    categories: translations.ja["portfolio.categories"],
    category: {
      website: translations.ja["portfolio.categories.website"],
      app: translations.ja["portfolio.categories.app"],
      event: translations.ja["portfolio.categories.event"],
      "source-code": translations.ja["portfolio.categories.sourceCode"],
      "advent-calendar": translations.ja["portfolio.categories.adventCalendar"],
      book: translations.ja["portfolio.categories.book"],
      curation: translations.ja["portfolio.categories.curation"]
    },
    skip: translations.ja["skip.to-content"],
    multilingual: "多言語ページ",
    related: "yamanoku.net関連ページ",
    portal: "ポータルサイト",
    portalDescription: "基本情報と各ページへの導線をまとめたサイト",
    records: "Records",
    recordsDescription: "これまでの登壇と発表資料をまとめたサイト",
    archives: "アーカイブ",
    archivesDescription: "これまで書いてきた記事やログをまとめたサイト",
    weblog: "ウェブログ",
    weblogDescription: "日記やブログ記事、ブックマークをまとめたログサイト",
    portalUrl: "https://yamanoku.net",
    contact: translations.ja["heading.contact"]
  },
  en: {
    title: "Portfolio",
    description: translations.en["sites.portfolio"],
    lead: translations.en["sites.portfolio"],
    portfolio_related: translations.en["portfolio.related"],
    github: translations.en["portfolio.github"],
    categories: translations.en["portfolio.categories"],
    category: {
      website: translations.en["portfolio.categories.website"],
      app: translations.en["portfolio.categories.app"],
      event: translations.en["portfolio.categories.event"],
      "source-code": translations.en["portfolio.categories.sourceCode"],
      "advent-calendar": translations.en["portfolio.categories.adventCalendar"],
      book: translations.en["portfolio.categories.book"],
      curation: translations.en["portfolio.categories.curation"]
    },
    skip: translations.en["skip.to-content"],
    multilingual: "Languages",
    related: "Related pages on yamanoku.net",
    portal: "Portal Site",
    portalDescription:
      "A page gathering basic information and links to each page.",
    records: "Records",
    recordsDescription:
      "A page gathering talks and presentation materials to date.",
    archives: "Archives",
    archivesDescription: "A page gathering articles and logs written to date.",
    weblog: "Weblog",
    weblogDescription:
      "A log site gathering diaries, blog posts, and bookmarks.",
    portalUrl: "https://yamanoku.net/en/",
    contact: translations.en["heading.contact"]
  }
} as const;
