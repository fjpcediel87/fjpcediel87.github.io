/*Ahora vamos a construir Learning Lab / Laboratorio, donde documentaremos nuestros experimentos con
 Python, MATLAB, R, OpenFOAM, Blender, Hugging Face y otras herramientas.
Mantendremos el mismo estilo visual de Research, pero organizaremos el contenido alrededor de experimentos.*/

"use client";

import { useLanguage } from "@/context/LanguageContext";
import ProjectCard from "@/components/home/ProjectCard";

const translations = {
  en: {
    title: "Learning Lab",
    subtitle:
      "Learning through experimentation, simulation, and computational exploration.",
    experiments: [
      {
        title: "Fluid Motion",
        category: "Three.js · Computational Fluid Dynamics",
        description:
          "Exploring velocity fields, vortices, and particle trajectories through interactive visualizations.",
      },
      {
        title: "Molecular Simulation",
        category: "Python · MATLAB",
        description:
          "Investigating molecular interactions, adsorption, and computational models of materials.",
      },
      {
        title: "Data Science",
        category: "R · Python",
        description:
          "Exploring statistical analysis, predictive modelling, and scientific data visualization.",
      },
      {
        title: "Artificial Intelligence",
        category: "Hugging Face · LangGraph",
        description:
          "Experimenting with machine learning models, AI agents, and reinforcement learning.",
      },
    ],
  },

  es: {
    title: "Laboratorio",
    subtitle:
      "Aprendiendo mediante experimentación, simulación y exploración computacional.",
    experiments: [
      {
        title: "Movimiento de fluidos",
        category: "Three.js · Dinámica de fluidos computacional",
        description:
          "Explorando campos de velocidades, vórtices y trayectorias de partículas mediante visualizaciones interactivas.",
      },
      {
        title: "Simulación molecular",
        category: "Python · MATLAB",
        description:
          "Investigando interacciones moleculares, adsorción y modelos computacionales de materiales.",
      },
      {
        title: "Ciencia de datos",
        category: "R · Python",
        description:
          "Explorando análisis estadístico, modelos predictivos y visualización de datos científicos.",
      },
      {
        title: "Inteligencia artificial",
        category: "Hugging Face · LangGraph",
        description:
          "Experimentando con modelos de aprendizaje automático, agentes de IA y aprendizaje por refuerzo.",
      },
    ],
  },
};

export default function LabPage() {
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
        {t.experiments.map((experiment) => (
  <ProjectCard
    key={experiment.title}
    category={experiment.category}
    title={experiment.title}
    description={experiment.description}
    accent="coral"
  />
))}
        </div>
      </section>
    </main>
  );
}