"use client";

import { useLanguage } from "@/context/LanguageContext";

const translations = {
  en: {
    title: "Urban & Regional Intelligence Observatory",
    subtitle:
      "Exploring geographic data, regional development, environmental systems, and spatial patterns.",
    regions: [
      {
        name: "Western Australia",
        category: "Australia",
        description:
          "Energy, mining, water resources, infrastructure, and environmental sustainability.",
      },
      {
        name: "Bogotá",
        category: "Colombia",
        description:
          "Urban mobility, air quality, population dynamics, and city development.",
      },
      {
        name: "Barranquilla",
        category: "Colombia",
        description:
          "Industrial development, port infrastructure, urban growth, and environmental risks.",
      },
      {
        name: "Boston, MA",
        category: "United States",
        description:
          "Innovation ecosystems, transportation, housing, and urban development.",
      },
      {
  name: "Akita-Tokyo",
  category: "Japan",
  description:
    "Population ageing, robotics, semiconductor technologies, energy systems, and natural disaster resilience.",
},
{
  name: "Singapore",
  category: "Singapore",
  description:
    "Smart cities, urban planning, water management, technological innovation, and environmental sustainability.",
},
    ],
  },

  es: {
    title: "Observatorio de Inteligencia Urbana y Regional",
    subtitle:
      "Explorando datos geográficos, desarrollo regional, sistemas ambientales y patrones espaciales.",
    regions: [
      {
        name: "Australia Occidental",
        category: "Australia",
        description:
          "Energía, minería, recursos hídricos, infraestructura y sostenibilidad ambiental.",
      },
      {
        name: "Bogotá",
        category: "Colombia",
        description:
          "Movilidad urbana, calidad del aire, dinámica poblacional y desarrollo de la ciudad.",
      },
      {
        name: "Barranquilla",
        category: "Colombia",
        description:
          "Desarrollo industrial, infraestructura portuaria, crecimiento urbano y riesgos ambientales.",
      },
      {
        name: "Boston, MA",
        category: "Estados Unidos",
        description:
          "Ecosistemas de innovación, transporte, vivienda y desarrollo urbano.",
      },
      {
  name: "Akita-Tokio",
  category: "Japón",
  description:
    "Envejecimiento poblacional, robótica, tecnologías de semiconductores, sistemas energéticos y resiliencia ante desastres naturales.",
},
{
  name: "Singapur",
  category: "Singapur",
  description:
    "Ciudades inteligentes, planificación urbana, gestión del agua, innovación tecnológica y sostenibilidad ambiental.",
},
    ],
  },
};

export default function ObservatoryPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[var(--color-navy)] px-8 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 text-4xl font-bold md:text-6xl">
            {t.title}
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-[var(--color-text-light-muted)]">
            {t.subtitle}
          </p>
        </div>
      </section>

      <section className="px-8 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          {t.regions.map((region) => (
            <article
              key={region.name}
              className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--color-violet)]">
                {region.category}
              </p>

              <h2 className="mb-4 text-2xl font-bold text-[var(--color-text-dark)]">
                {region.name}
              </h2>

              <p className="leading-relaxed text-[var(--color-text-muted)]">
                {region.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}