"use client";

import { useLanguage } from "@/context/LanguageContext";
import { articles, languageNames } from "@/data/articles";
import ProjectCard from "@/components/home/ProjectCard";

const translations = {
  en: {
    title: "Writing",
    subtitle: "Ideas, reflections, and discoveries along my learning journey.",
    featured: "My Writing",
    language: "Language",
    read: "Read on Substack",
    upcoming: "More stories and reflections coming soon.",
  },
  es: {
    title: "Escritos",
    subtitle: "Ideas, reflexiones y descubrimientos a lo largo de mi proceso de aprendizaje.",
    featured: "Mis publicaciones",
    language: "Idioma",
    read: "Leer en Substack",
    upcoming: "Próximamente, más artículos y reflexiones.",
  },
};

export default function WritingPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[var(--color-navy)] px-8 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 text-5xl font-bold md:text-6xl">
            {t.title}
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-[var(--color-text-light-muted)]">
            {t.subtitle}
          </p>
        </div>
      </section>

      <section className="px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-bold text-[var(--color-text-dark)]">
            {t.featured}
          </h2>

          <div className="grid gap-8 lg:grid-cols-2">
            {articles.map((article) => {
              const content = article.translations[language];
              const originalLanguage =
                languageNames[article.originalLanguage][language];

            return (
  <ProjectCard
    key={article.id}
    category={content.category}
    title={article.title}
    description={content.description}
    accent="coral"
  >
    <div className="mt-6">
      <p className="mb-4 text-sm text-[var(--color-text-muted)]">
        {t.language}: {originalLanguage}
      </p>

      {article.url && (
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[var(--color-coral)] hover:underline"
        >
          {t.read} →
        </a>
      )}
    </div>
  </ProjectCard>
);
            })}
          </div>

          <p className="mt-12 text-[var(--color-text-muted)]">
            {t.upcoming}
          </p>
        </div>
      </section>
    </main>
  );
}