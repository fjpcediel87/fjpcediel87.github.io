"use client";

import { useLanguage } from "@/context/LanguageContext";
import ProjectCard from "@/components/home/ProjectCard";

const translations = {
  en: {
    title: "Research",
    subtitle: "Exploring scientific questions through computation, experimentation, and data.",
    areas: [
      {
        title: "Materials Science",
        category: "Materials & Chemistry",
        description:
          "Advanced materials, graphene, molecular adsorption, corrosion and computational materials science.",
      },
      {
        title: "Computational Engineering",
        category: "Engineering & Simulation",
        description:
          "Fluid dynamics, transport phenomena, process control and numerical simulation.",
      },
      {
        title: "Artificial Intelligence",
        category: "AI & Computing",
        description:
          "Machine learning, reinforcement learning, AI agents and scientific discovery.",
      },
      {
        title: "Research Intelligence",
        category: "Emerging Technologies",
        description:
          "Semiconductors, quantum technologies, catalysis and emerging research ecosystems.",
      },
    ],
  },

  es: {
    title: "Investigación",
    subtitle:
      "Explorando preguntas científicas mediante computación, experimentación y análisis de datos.",
    areas: [
      {
        title: "Ciencia de materiales",
        category: "Materiales y química",
        description:
          "Materiales avanzados, grafeno, adsorción molecular, corrosión y ciencia computacional de materiales.",
      },
      {
        title: "Ingeniería computacional",
        category: "Ingeniería y simulación",
        description:
          "Dinámica de fluidos, fenómenos de transporte, control de procesos y simulación numérica.",
      },
      {
        title: "Inteligencia artificial",
        category: "IA y computación",
        description:
          "Aprendizaje automático, aprendizaje por refuerzo, agentes de IA y descubrimiento científico.",
      },
      {
        title: "Inteligencia de investigación",
        category: "Tecnologías emergentes",
        description:
          "Semiconductores, tecnologías cuánticas, catálisis y ecosistemas emergentes de investigación.",
      },
    ],
  },
};

export default function ResearchPage() {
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
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
         {t.areas.map((area) => (
  <ProjectCard
    key={area.title}
    category={area.category}
    title={area.title}
    description={area.description}
    accent="turquoise"
  />
))}
        </div>
      </section>
    </main>
  );
}