"use client";

import { journeyEvents } from "@/data/journey";
import { useEffect, useRef, useState } from "react";

type JourneyTimelineProps = {
  language: "en" | "es";
};

const categoryColors: Record<string, string> = {
  personal: "journey-marker-personal",
  education: "journey-marker-education",
  career: "journey-marker-career",
  research: "journey-marker-research",
  exploration: "journey-marker-exploration",
  technology: "journey-marker-technology",
};
const categoryTextColors: Record<string, string> = {
  personal: "journey-text-personal",
  education: "journey-text-education",
  career: "journey-text-career",
  research: "journey-text-research",
  exploration: "journey-text-exploration",
  technology: "journey-text-technology",
};
const categories = [
  "all",
  "personal",
  "education",
  "career",
  "research",
  "exploration",
  "technology",
] as const;

type CategoryFilter = (typeof categories)[number];

const categoryLabels = {
  en: {
    all: "All",
    personal: "Personal",
    education: "Education",
    career: "Career",
    research: "Research",
    exploration: "Exploration",
    technology: "Technology",
  },
  es: {
    all: "Todos",
    personal: "Personal",
    education: "Educación",
    career: "Trayectoria",
    research: "Investigación",
    exploration: "Exploración",
    technology: "Tecnología",
  },
};


export default function JourneyTimeline({
  language,
}: JourneyTimelineProps) {
    const [activeCategory, setActiveCategory] =
  useState<CategoryFilter>("all");

const filteredEvents = journeyEvents.filter(
  (event) =>
    activeCategory === "all" ||
    event.category === activeCategory
);
    const timelineRef = useRef<HTMLElement>(null);

useEffect(() => {
  const timeline = timelineRef.current;

  if (!timeline) return;

  const cards = timeline.querySelectorAll(".journey-event");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  cards.forEach((card) => observer.observe(card));

 return () => observer.disconnect();
}, [activeCategory]);
  return (
   <section
  ref={timelineRef}
  className="relative mx-auto max-w-5xl px-4 py-16"
>
    {/* Category filters */}
<div
  className="relative z-20 mb-16 flex flex-wrap justify-center gap-3"
  role="group"
  aria-label={
    language === "en"
      ? "Filter timeline by category"
      : "Filtrar cronología por categoría"
  }
>
  {categories.map((category) => {
  const count =
    category === "all"
      ? journeyEvents.length
      : journeyEvents.filter(
          (event) => event.category === category
        ).length;

  return (
    <button
      key={category}
      type="button"
      onClick={() => setActiveCategory(category)}
      aria-pressed={activeCategory === category}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        activeCategory === category
          ? "border-[var(--color-coral)] bg-[var(--color-coral)] text-[var(--color-navy)]"
          : "border-white/20 bg-white/5 text-slate-300 hover:border-[var(--color-coral)] hover:text-white"
      }`}
    >
      {categoryLabels[language][category]}
      <span className="ml-2 text-xs opacity-70">
        ({count})
      </span>
    </button>
  );
})}
    
</div>

      {/* Timeline vertical */}
      

      <div className="relative space-y-8">
  <div className="absolute left-4 top-0 bottom-0 w-px bg-white/20 md:left-1/2" />
        {filteredEvents.map((event, index) => (
          <div
  key={event.id}
  className={`journey-event relative flex items-center ${
    index % 2 === 0
      ? "md:flex-row"
      : "md:flex-row-reverse"
  }`}
>
            {/* Timeline marker */}
            <div
              className={`absolute left-4 z-10 h-4 w-4 rounded-full border-4 border-[#101C30] md:left-1/2 md:-translate-x-1/2 ${
                categoryColors[event.category]
              }`}
            />
            {/* Horizontal connector */}
<div
  aria-hidden="true"
  className={`absolute top-1/2 hidden h-px w-[5%] bg-white/20 md:block ${
    index % 2 === 0
      ? "left-[45%]"
      : "right-[45%]"
  }`}
/>

            {/* Event card */}
            <div
              className={`ml-12 w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:ml-0 md:w-[45%] ${
                index % 2 === 0
                  ? "md:mr-auto"
                  : "md:ml-auto"
              }`}
            >
              <span
  className={`text-sm font-semibold ${
    categoryTextColors[event.category]
  }`}
>
  {event.period}
</span>

              <h3 className="mt-2 text-xl font-bold text-white">
                {event.title[language]}
              </h3>

              <p className="mt-3 leading-relaxed text-slate-300">
                {event.description[language]}
              </p>

              {event.location && (
  <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
    <img
      src="https://api.iconify.design/fluent/globe-location-24-regular.svg?color=%23CBD5E1"
      alt=""
      width={18}
      height={18}
      className="shrink-0"
    />
    <span>{event.location}</span>
  </div>
)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}