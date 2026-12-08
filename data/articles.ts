export type ArticleLanguage =
  | "en"
  | "es"
  | "de"
  | "ja"
  | "ko"
  | "zh";

export type SiteLanguage = "en" | "es";

export interface Article {
  id: string;
  title: string;
  originalLanguage: ArticleLanguage;
  url: string;
  publishedAt?: string;
  image?: string;

  translations: {
    en: {
      category: string;
      description: string;
    };
    es: {
      category: string;
      description: string;
    };
  };
}

export const languageNames: Record<
  ArticleLanguage,
  Record<SiteLanguage, string>
> = {
  en: { en: "English", es: "Inglés" },
  es: { en: "Spanish", es: "Español" },
  de: { en: "German", es: "Alemán" },
  ja: { en: "Japanese", es: "Japonés" },
  ko: { en: "Korean", es: "Coreano" },
  zh: { en: "Chinese", es: "Chino" },
};

export const articles: Article[] = [
  {
    id: "tracking-learning",
    title: "Tracking My Learning Process",
    originalLanguage: "en",
    url: "https://substack.com/home/post/p-221988945",

    translations: {
      en: {
        category: "Learning & Personal Reflections",
        description:
          "Reflections on returning to Colombia after seven years in Australia, reconnecting with family, and exploring new opportunities through engineering, artificial intelligence, research, and languages.",
      },

      es: {
        category: "Aprendizaje y reflexiones personales",
        description:
          "Reflexiones sobre mi regreso a Colombia después de siete años en Australia, el reencuentro con mi familia y la exploración de nuevas oportunidades mediante la ingeniería, la inteligencia artificial, la investigación y los idiomas.",
      },
    },
  },
];