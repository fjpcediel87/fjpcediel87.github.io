"use client";

import { useLanguage } from "@/context/LanguageContext";
import { articles, languageNames } from "@/data/articles";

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
               <article
  key={article.id}
  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
>
  <div className="h-full border-l-4 border-[var(--color-coral)] p-8 md:p-12">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--color-coral)]">
                    {content.category}
                  </p>

                  <h3 className="mb-4 text-2xl font-bold text-[var(--color-text-dark)]">
                    {article.title}
                  </h3>

                  <p className="mb-4 text-sm text-[var(--color-text-muted)]">
                    {t.language}: {originalLanguage}
                  </p>

                  <p className="mb-8 leading-relaxed text-[var(--color-text-muted)]">
                    {content.description}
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
                </article>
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