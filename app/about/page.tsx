"use client";

import { useLanguage } from "@/context/LanguageContext";

const translations = {
  en: {
    title: "About Me",
    description:
      "My journey through engineering, research, travel, and continuous learning.",
    comingSoon: "My personal timeline is coming soon.",
  },
  es: {
    title: "Sobre mí",
    description:
      "Mi recorrido por la ingeniería, la investigación, los viajes y el aprendizaje continuo.",
    comingSoon: "Próximamente, mi línea de tiempo personal.",
  },
};

export default function AboutPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[var(--color-navy)] px-8 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 text-5xl font-bold">
            {t.title}
          </h1>

          <p className="max-w-2xl text-lg text-[var(--color-text-light-muted)]">
            {t.description}
          </p>
        </div>
      </section>

      <section className="px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-lg text-[var(--color-text-muted)]">
            {t.comingSoon}
          </p>
        </div>
      </section>
    </main>
  );
}