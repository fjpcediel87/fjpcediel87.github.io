import type { LocalizedText } from "./journey";

export type JourneyPlaceCategory =
  | "home"
  | "exploration"
  | "academic";

export type JourneyPlace = {
  id: string;
  name: LocalizedText;
  country: string;
  category: JourneyPlaceCategory;
  coordinates: [number, number];
  description: LocalizedText;
  relatedEvents: string[];
};

export type JourneyConnection = {
  id: string;
  from: string;
  to: string;
  type: "journey" | "exploration";
};

export type JourneyRoute = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  places: string[];
  type: "journey" | "exploration";
  sequence: "chronological" | "thematic";
};

export const journeyPlaces: JourneyPlace[] = [
  {
    id: "barranquilla",
    name: {
      en: "Barranquilla",
      es: "Barranquilla",
    },
    country: "Colombia",
    category: "home",
    coordinates: [-74.7964, 10.9639],
    description: {
      en: "My journey began on Colombia's Caribbean coast, where I discovered my interest in science and engineering.",
      es: "Mi historia comenzó en la costa Caribe colombiana, donde descubrí mi interés por la ciencia y la ingeniería.",
    },
    relatedEvents: [
      "caribbean-roots",
      "finding-engineering",
    ],
  },
  {
    id: "bogota",
    name: {
      en: "Bogotá",
      es: "Bogotá",
    },
    country: "Colombia",
    category: "home",
    coordinates: [-74.0721, 4.711],
    description: {
      en: "An important chapter of my journey, shaped by professional experiences, learning, and new beginnings.",
      es: "Una etapa importante de mi trayectoria, marcada por experiencias profesionales, aprendizaje y nuevos comienzos.",
    },
    relatedEvents: [
      "finding-engineering",
      "professional-foundations",
      "journey-continues",
    ],
  },
  {
    id: "boston",
    name: {
      en: "Boston",
      es: "Boston",
    },
    country: "United States",
    category: "home",
    coordinates: [-71.0589, 42.3601],
    description: {
      en: "My first international experience introduced me to new cultures, logistics, and the challenges of working abroad.",
      es: "Mi primera experiencia internacional me permitió conocer nuevas culturas, la logística y los desafíos de trabajar en el extranjero.",
    },
    relatedEvents: [
      "beyond-borders",
      "professional-foundations",
    ],
  },
  {
    id: "perth",
    name: {
      en: "Perth",
      es: "Perth",
    },
    country: "Australia",
    category: "home",
    coordinates: [115.8605, -31.9505],
    description: {
      en: "What began as a journey to learn English evolved into postgraduate engineering studies, scientific research, and digital innovation.",
      es: "Lo que comenzó como un viaje para aprender inglés evolucionó hacia estudios de posgrado en ingeniería, investigación científica e innovación digital.",
    },
    relatedEvents: [
      "new-beginning-australia",
      "molecular-simulation",
      "scientific-research",
      "research-career",
      "research-technology",
    ],
  },
  {
  id: "yanchep",
  name: {
    en: "Yanchep",
    es: "Yanchep",
  },
  country: "Australia",
  category: "exploration",
  coordinates: [115.684, -31.55],
  description: {
    en: "Exploring the natural landscapes of Western Australia.",
    es: "Explorando los paisajes naturales de Western Australia.",
  },
  relatedEvents: ["exploring-cultures"],
},
{
  id: "pinnacles",
  name: {
    en: "The Pinnacles",
    es: "The Pinnacles",
  },
  country: "Australia",
  category: "exploration",
  coordinates: [115.161, -30.605],
  description: {
    en: "Discovering one of Western Australia's remarkable natural landscapes.",
    es: "Descubriendo uno de los paisajes naturales más singulares de Western Australia.",
  },
  relatedEvents: ["exploring-cultures"],
},
{
  id: "gingin",
  name: {
    en: "Gingin",
    es: "Gingin",
  },
  country: "Australia",
  category: "exploration",
  coordinates: [115.903, -31.349],
  description: {
    en: "Community volunteering and exploring scientific and natural environments beyond Perth.",
    es: "Voluntariado comunitario y exploración de entornos científicos y naturales fuera de Perth.",
  },
  relatedEvents: ["exploring-cultures"],
},
{
  id: "canberra",
  name: {
    en: "Canberra",
    es: "Canberra",
  },
  country: "Australia",
  category: "exploration",
  coordinates: [149.1300, -35.2809],
  description: {
    en: "Exploring Australia's capital through its museums, green spaces, and cultural experiences.",
    es: "Explorando la capital australiana a través de sus museos, espacios verdes y experiencias culturales.",
  },
  relatedEvents: ["exploring-cultures"],
},
{
  id: "melbourne",
  name: {
    en: "Melbourne",
    es: "Melbourne",
  },
  country: "Australia",
  category: "exploration",
  coordinates: [144.9631, -37.8136],
  description: {
    en: "Discovering a city where scientific institutions, natural history, and sporting traditions come together.",
    es: "Descubriendo una ciudad donde convergen las instituciones científicas, la historia natural y las tradiciones deportivas.",
  },
  relatedEvents: ["exploring-cultures"],
},
{
  id: "akita",
  name: {
    en: "Akita",
    es: "Akita",
  },
  country: "Japan",
  category: "exploration",
  coordinates: [140.103, 40.326],
  description: {
    en: "An immersive experience exploring Japanese language, winter landscapes, and traditional culture.",
    es: "Una experiencia de inmersión en el idioma japonés, los paisajes invernales y la cultura tradicional.",
  },
  relatedEvents: [
    "exploring-cultures",
    "emerging-technologies",
  ],
},
{
  id: "tokyo",
  name: {
    en: "Tokyo",
    es: "Tokio",
  },
  country: "Japan",
  category: "exploration",
  coordinates: [139.6917, 35.6895],
  description: {
    en: "Discovering Japan's vibrant capital, where tradition, technology, and urban life meet.",
    es: "Descubriendo la vibrante capital japonesa, donde convergen la tradición, la tecnología y la vida urbana.",
  },
  relatedEvents: ["exploring-cultures"],
},
{
  id: "singapore",
  name: {
    en: "Singapore",
    es: "Singapur",
  },
  country: "Singapore",
  category: "exploration",
  coordinates: [103.8198, 1.3521],
  description: {
    en: "Exploring a city where culture, technology, and scientific research come together, including visits to academic institutions.",
    es: "Explorando una ciudad donde convergen la cultura, la tecnología y la investigación científica, incluyendo visitas a instituciones académicas.",
  },
  relatedEvents: [
    "exploring-cultures",
    "emerging-technologies",
  ],
},
{
  id: "kuala-lumpur",
  name: {
    en: "Kuala Lumpur",
    es: "Kuala Lumpur",
  },
  country: "Malaysia",
  category: "exploration",
  coordinates: [101.6869, 3.139],
  description: {
    en: "Discovering Malaysia's capital through its architecture, green spaces, museums, and urban landscapes.",
    es: "Descubriendo la capital de Malasia a través de su arquitectura, espacios verdes, museos y paisajes urbanos.",
  },
  relatedEvents: ["exploring-cultures"],
},
{
  id: "bali",
  name: {
    en: "Bali",
    es: "Bali",
  },
  country: "Indonesia",
  category: "exploration",
  coordinates: [115.1889, -8.4095],
  description: {
    en: "Exploring the tropical landscapes and cultural atmosphere of Indonesia.",
    es: "Explorando los paisajes tropicales y el ambiente cultural de Indonesia.",
  },
  relatedEvents: ["exploring-cultures"],
},
];

export const journeyConnections: JourneyConnection[] = [
  {
    id: "barranquilla-bogota",
    from: "barranquilla",
    to: "bogota",
    type: "journey",
  },
  {
    id: "bogota-boston",
    from: "bogota",
    to: "boston",
    type: "journey",
  },
  {
    id: "boston-bogota",
    from: "boston",
    to: "bogota",
    type: "journey",
  },
  {
    id: "bogota-perth",
    from: "bogota",
    to: "perth",
    type: "journey",
  },
];

export const journeyRoutes: JourneyRoute[] = [
  {
    id: "my-journey",
    title: {
      en: "My Journey",
      es: "Mi trayectoria",
    },
    description: {
      en: "The places that shaped my personal, academic, and professional journey.",
      es: "Los lugares que marcaron mi trayectoria personal, académica y profesional.",
    },
    places: [
      "barranquilla",
      "bogota",
      "boston",
      "perth",
    ],
    type: "journey",
    sequence: "thematic",
  },
  {
    id: "western-australia",
    title: {
      en: "Exploring Western Australia",
      es: "Explorando Australia Occidental",
    },
    description: {
      en: "Discovering natural landscapes and participating in community experiences beyond Perth.",
      es: "Descubriendo paisajes naturales y participando en experiencias comunitarias fuera de Perth.",
    },
    places: [
      "perth",
      "yanchep",
      "gingin",
      "pinnacles",
    ],
    type: "exploration",
    sequence: "thematic",
  },
  {
    id: "eastern-australia",
    title: {
      en: "Exploring Eastern Australia",
      es: "Explorando el este de Australia",
    },
    description: {
      en: "Exploring Australia's capital and discovering Melbourne's cultural and scientific attractions.",
      es: "Explorando la capital australiana y descubriendo las atracciones culturales y científicas de Melbourne.",
    },
    places: [
      "perth",
      "canberra",
      "melbourne",
    ],
    type: "exploration",
    sequence: "chronological",
  },
  {
    id: "winter-japan",
    title: {
      en: "Winter in Japan",
      es: "Invierno en Japón",
    },
    description: {
      en: "A journey through Japanese language, winter traditions, and cultural exploration.",
      es: "Un recorrido por el idioma japonés, las tradiciones invernales y la exploración cultural.",
    },
    places: [
      "perth",
      "akita",
      "tokyo",
      "singapore",
    ],
    type: "exploration",
    sequence: "chronological",
  },
  {
    id: "southeast-asia",
    title: {
      en: "Exploring Southeast Asia",
      es: "Explorando el Sudeste Asiático",
    },
    description: {
      en: "Discovering new cultures, cities, and academic environments across Southeast Asia.",
      es: "Descubriendo nuevas culturas, ciudades y entornos académicos en el Sudeste Asiático.",
    },
    places: [
      "perth",
      "bali",
      "kuala-lumpur",
      "singapore",
    ],
    type: "exploration",
    sequence: "chronological",
  },
];