export type JourneyCategory =
  | "personal"
  | "education"
  | "career"
  | "research"
  | "exploration"
  | "technology";

export type LocalizedText = {
  en: string;
  es: string;
};

export type JourneyEvent = {
  id: string;
  period: string;
  title: LocalizedText;
  description: LocalizedText;
  category: JourneyCategory;
  location?: string;
  image?: string;
  connections?: string[];
};

export const journeyEvents: JourneyEvent[] = [
  {
    id: "caribbean-roots",
    period: "Early Years",
    title: {
      en: "Caribbean Roots",
      es: "Raíces caribeñas",
    },
    description: {
      en: "My journey began on Colombia's Caribbean coast, where I developed an early curiosity about science, technology, and the world beyond my surroundings.",
      es: "Mi historia comenzó en la costa Caribe colombiana, donde desarrollé una curiosidad por la ciencia, la tecnología y el mundo más allá de mi entorno.",
    },
    category: "personal",
    location: "Colombia",
    connections: ["colombia", "scientific-curiosity"],
  },
  {
    id: "finding-engineering",
    period: "2000s",
    title: {
      en: "Finding My Path in Engineering",
      es: "Encontrando mi camino en la ingeniería",
    },
    description: {
      en: "My academic journey led me to Chemical Engineering, where I developed a foundation in scientific thinking, problem-solving, and industrial processes.",
      es: "Mi trayectoria académica me llevó a la Ingeniería Química, donde desarrollé bases en pensamiento científico, resolución de problemas y procesos industriales.",
    },
    category: "education",
    location: "Colombia",
    connections: [
      "chemical-engineering",
      "scientific-thinking",
      "industrial-processes",
    ],
  },
  {
  id: "beyond-borders",
  period: "2010s",
  title: {
    en: "Beyond Borders",
    es: "Más allá de las fronteras",
  },
  description: {
    en: "My first international experiences introduced me to new cultures, different working environments, and the challenges of adapting to life abroad.",
    es: "Mis primeras experiencias internacionales me permitieron conocer nuevas culturas, diferentes entornos laborales y los desafíos de adaptarme a la vida en el extranjero.",
  },
  category: "exploration",
  location: "North America",
  connections: [
    "international-experience",
    "adaptability",
    "logistics",
  ],
},
{
  id: "professional-foundations",
  period: "2010s",
  title: {
    en: "Building My Professional Foundations",
    es: "Construyendo mis bases profesionales",
  },
  description: {
    en: "Working across customer service, operations, and logistics introduced me to structured workflows, information systems, and the importance of effective communication.",
    es: "Trabajar en atención al cliente, operaciones y logística me permitió conocer procesos estructurados, sistemas de información y la importancia de una comunicación efectiva.",
  },
  category: "career",
  location: "Colombia & North America",
  connections: [
    "customer-service",
    "operations",
    "logistics",
    "information-systems",
  ],
},
{
  id: "new-beginning-australia",
  period: "Late 2010s",
  title: {
    en: "A New Beginning in Australia",
    es: "Un nuevo comienzo en Australia",
  },
  description: {
    en: "What began as a journey to improve my English became an unexpected opportunity to return to engineering and pursue postgraduate studies.",
    es: "Lo que comenzó como un viaje para mejorar mi inglés se convirtió en una oportunidad inesperada para regresar a la ingeniería y realizar estudios de posgrado.",
  },
  category: "education",
  location: "Australia",
  connections: [
    "english-learning",
    "chemical-engineering",
    "postgraduate-education",
  ],
},
{
  id: "scientific-research",
  period: "Early 2020s",
  title: {
    en: "Entering Scientific Research",
    es: "Mis primeros pasos en la investigación científica",
  },
  description: {
    en: "My journey into scientific research began with volunteering and evolved into supporting laboratory operations, experimental activities, and industrial research projects.",
    es: "Mi trayectoria en investigación científica comenzó con el voluntariado y evolucionó hacia el apoyo a operaciones de laboratorio, actividades experimentales y proyectos de investigación industrial.",
  },
  category: "research",
  location: "Australia",
  connections: [
    "chemical-engineering",
    "laboratory-operations",
    "scientific-research",
    "experimental-research",
  ],
},
{
  id: "research-career",
  period: "2020s",
  title: {
    en: "Growing in Research Operations",
    es: "Creciendo profesionalmente en investigación",
  },
  description: {
    en: "My professional responsibilities expanded across research operations, procurement, laboratory management, and scientific infrastructure projects, bringing together engineering and operational problem-solving.",
    es: "Mis responsabilidades profesionales se ampliaron hacia operaciones de investigación, procurement, gestión de laboratorios y proyectos de infraestructura científica, combinando ingeniería y resolución de problemas operativos.",
  },
  category: "career",
  location: "Australia",
  connections: [
    "research-operations",
    "procurement",
    "laboratory-management",
    "research-infrastructure",
  ],
},
{
  id: "research-technology",
  period: "2020s",
  title: {
    en: "Connecting Research and Technology",
    es: "Conectando la investigación y la tecnología",
  },
  description: {
    en: "Working in research environments inspired me to explore digital tools for improving laboratory workflows, organising scientific information, and supporting better decisions.",
    es: "Mi experiencia en entornos de investigación me motivó a explorar herramientas digitales para mejorar los procesos de laboratorio, organizar información científica y apoyar la toma de decisiones.",
  },
  category: "technology",
  location: "Australia",
  connections: [
    "laboratory-automation",
    "information-systems",
    "process-improvement",
    "data-analytics",
  ],
},
{
  id: "molecular-simulation",
  period: "Early 2020s",
  title: {
    en: "Exploring Molecular Simulation",
    es: "Explorando la simulación molecular",
  },
  description: {
    en: "My postgraduate research introduced me to molecular simulation and advanced materials, exploring the behaviour of gases in graphene-based structures.",
    es: "Mi investigación de posgrado me introdujo a la simulación molecular y los materiales avanzados, explorando el comportamiento de gases en estructuras basadas en grafeno.",
  },
  category: "education",
  location: "Australia",
  connections: [
    "molecular-simulation",
    "graphene",
    "advanced-materials",
  ],
},
{
  id: "exploring-cultures",
  period: "2020s",
  title: {
    en: "Discovering New Cultures",
    es: "Descubriendo nuevas culturas",
  },
  description: {
    en: "Travelling across different countries expanded my interest in languages, cultural traditions, scientific institutions, and the connections between people and places.",
    es: "Viajar por diferentes países amplió mi interés por los idiomas, las tradiciones culturales, las instituciones científicas y las conexiones entre personas y lugares.",
  },
  category: "exploration",
  location: "Asia & Oceania",
  connections: [
    "travel",
    "languages",
    "cultural-exploration",
  ],
},
{
  id: "emerging-technologies",
  period: "Mid-2020s",
  title: {
    en: "Exploring Emerging Technologies",
    es: "Explorando tecnologías emergentes",
  },
  description: {
    en: "My experiences in scientific research and digital systems inspired me to explore artificial intelligence, quantum technologies, and modern software development.",
    es: "Mis experiencias en investigación científica y sistemas digitales me motivaron a explorar la inteligencia artificial, las tecnologías cuánticas y el desarrollo moderno de software.",
  },
  category: "technology",
  location: "Global",
  connections: [
    "artificial-intelligence",
    "quantum-technologies",
    "software-development",
  ],
},
{
  id: "journey-continues",
  period: "Present",
  title: {
    en: "The Journey Continues",
    es: "El viaje continúa",
  },
  description: {
    en: "Today, I continue learning, building projects, and exploring opportunities where engineering, scientific research, and technology intersect.",
    es: "Hoy continúo aprendiendo, desarrollando proyectos y explorando oportunidades donde convergen la ingeniería, la investigación científica y la tecnología.",
  },
  category: "personal",
  location: "Global",
  connections: [
    "lifelong-learning",
    "engineering",
    "scientific-research",
    "technology",
  ],
},
];