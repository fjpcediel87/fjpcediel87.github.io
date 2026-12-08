"use client";

import { useLanguage } from "@/context/LanguageContext";
//import OpenEndedLearning from "@/components/visualisations/OpenEndedLearning";
import FluidMotion3D from "@/components/visualisations/FluidMotion3D";
/////
const translations = {
  en: {
    category: "Engineering · Science · Data",
    title: "Science to Understand the World",
    description:
      "Exploring ideas, learning through experimentation, and connecting science, technology, and society.",
    button: "Explore Projects",
  },
  es: {
    category: "Ingeniería · Ciencia · Datos",
    title: "Ciencia para entender el mundo",
    description:
      "Explorando ideas, aprendiendo mediante la experimentación y conectando ciencia, tecnología y sociedad.",
    button: "Explorar proyectos",
  },
};
////
export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="bg-[var(--color-navy)] text-white">
      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-8 py-20 md:grid-cols-2 lg:gap-20">

        {/* Left: Editorial content */}
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-turquoise)]">
            {t.category}
          </p>

          <h1 className="mb-8 text-5xl font-bold leading-tight md:text-6xl">
            {t.title}
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-relaxed text-[var(--color-text-light-muted)]">
            {t.description}
          </p>

          <a
            href="#projects"
            className="inline-block rounded-full bg-[var(--color-coral)] px-8 py-4 font-semibold text-[var(--color-text-dark)] transition-colors hover:bg-[var(--color-coral-hover)]"
          >
            {t.button}
          </a>
        </div>

        {/* Right: Scientific visualisation placeholder */}
        <div className="flex min-h-[400px] items-center justify-center">
  {/*<OpenEndedLearning />*/}
  <FluidMotion3D />
</div>

      </div>
    </section>
  );
}

