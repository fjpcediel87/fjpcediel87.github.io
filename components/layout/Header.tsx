"use client";

import { useLanguage } from "@/context/LanguageContext";



const translations = {
  en: {
    research: "Research",
    laboratory: "Learning Lab",
    observatory: "Observatory",
    writing: "Writing",
    about: "About",
  },
  es: {
    research: "Investigación",
    laboratory: "Laboratorio",
    observatory: "Observatorio",
    writing: "Escritos",
    about: "Sobre mí",
  },
};

export default function Header() {

  const { language, setLanguage } = useLanguage();

  const t = translations[language];

  return (
    <header className="bg-white text-[#101C30]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-8 py-6">

        <a
  href="/"
  className="flex items-center gap-3"
>
  <img
    src="/fjpcicon3.png"
    alt="Fernando Perozo-Cediel"
    width={200}
    height={160}
    className="h-30 w-30 object-contain"
  />

  <span className="text-xl font-bold">
    Fernando Perozo-Cediel
  </span>
</a>

        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap items-center gap-6 text-sm font-medium">

            <li>
  <a
    href="/research/"
    className="transition-colors hover:text-[var(--color-turquoise)]"
  >
    {t.research}
  </a>
</li>

          <li>
  <a
    href="/lab/"
    className="transition-colors hover:text-[var(--color-turquoise)]"
  >
    {t.laboratory}
  </a>
</li>

         <li>
  <a
    href="/observatory/"
    className="transition-colors hover:text-[var(--color-turquoise)]"
  >
    {t.observatory}
  </a>
</li>

         <li>
  <a
    href="/writing/"
    className="transition-colors hover:text-[var(--color-turquoise)]"
  >
    {t.writing}
  </a>
</li>
<li>
  <a
    href="/about/"
    className="transition-colors hover:text-[var(--color-turquoise)]"
  >
    {t.about}
  </a>
</li>

           

          </ul>
        </nav>

        <div className="flex items-center gap-2 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setLanguage("en")}
            aria-pressed={language === "en"}
            className={language === "en" ? "text-teal-600" : ""}
          >
            EN
          </button>

          <span>/</span>

          <button
            type="button"
            onClick={() => setLanguage("es")}
            aria-pressed={language === "es"}
            className={language === "es" ? "text-teal-600" : ""}
          >
            ES
          </button>
        </div>

      </div>
    </header>
  );
}
