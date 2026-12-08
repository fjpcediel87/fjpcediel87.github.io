"use client";

import { useLanguage } from "@/context/LanguageContext";
import Hero from "@/components/home/Hero";
import ProjectCard from "@/components/home/ProjectCard";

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
    <h2 className="mb-12 text-3xl font-bold md:text-4xl">
      {t.recent}
    </h2>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        category={
          language === "en"
            ? "Materials Science"
            : "Ciencia de materiales"
        }
        title={
          language === "en"
            ? "Adsorption in Graphene"
            : "Adsorción en grafeno"
        }
        description={
          language === "en"
            ? "Exploring molecular adsorption and computational models of porous materials."
            : "Explorando la adsorción molecular y los modelos computacionales de materiales porosos."
        }
        image="/projects/graphene.jpg"
        href="#projects"
      />

      <ProjectCard
        category={
          language === "en"
            ? "Computational Engineering"
            : "Ingeniería computacional"
        }
        title={
          language === "en"
            ? "Computational Fluid Dynamics"
            : "Dinámica de fluidos computacional"
        }
        description={
          language === "en"
            ? "Investigating fluid motion, numerical methods and scientific visualization."
            : "Investigando el movimiento de fluidos, los métodos numéricos y la visualización científica."
        }
        image="/projects/cfd.jpg"
        href="#projects"
      />

      <ProjectCard
        category={
          language === "en"
            ? "Geospatial Intelligence"
            : "Inteligencia geoespacial"
        }
        title={
          language === "en"
            ? "Urban & Regional Intelligence"
            : "Inteligencia urbana y regional"
        }
        description={
          language === "en"
            ? "Exploring geographic data, urban systems and regional development."
            : "Explorando datos geográficos, sistemas urbanos y desarrollo regional."
        }
        image="/projects/geospatial.jpg"
        href="#projects"
      />
    </div>
  </div>
</section>
    </main>
  );
}