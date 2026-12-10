"use client";

import { useLanguage } from "@/context/LanguageContext";
import JourneyTimeline from "./components/JourneyTimeline";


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
      

      <section className="bg-[var(--color-navy)]">
  <JourneyTimeline language={language} />
 <div className="mx-auto max-w-4xl px-6 py-16 text-center">
  <h2 className="mb-4 text-3xl font-bold text-white">
    {language === "en"
      ? "Across Places, Through Science"
      : "A través de lugares y ciencia"}
  </h2>

  <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-[var(--color-text-light-muted)]">
    {language === "en"
      ? "Explore the places, cultures, and experiences that have shaped my journey through an interactive 3D StoryMap."
      : "Explora los lugares, culturas y experiencias que han marcado mi recorrido mediante un StoryMap interactivo en 3D."}
  </p>

  <a
    href="https://storymaps.arcgis.com/stories/26bc9e0f8a5244f38ae30e77c2d2a5ac"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center rounded-xl bg-[var(--color-turquoise)] px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
  >
    {language === "en"
      ? "Explore My Journey in ArcGIS StoryMaps ↗"
      : "Explora mi recorrido en ArcGIS StoryMaps ↗"}
  </a>
</div>
</section>


    </main>

    
  );
}