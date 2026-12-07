"use client";

import { useLanguage } from "@/context/LanguageContext";
import Hero from "@/components/home/Hero";

const translations = {
  en: {
    recent: "Recent Explorations",
  },
  es: {
    recent: "Exploraciones recientes",
  },
};

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main>
      <Hero />

      <section
        id="projects"
        className="bg-white px-8 py-20 text-[#101C30]"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            {t.recent}
          </h2>
        </div>
      </section>
    </main>
  );
}