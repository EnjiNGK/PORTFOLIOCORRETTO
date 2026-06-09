import heroNether from "@/assets/hero-portal.jpg";
import heroEnd from "@/assets/end-portal.jpg";
import loreNether from "@/assets/profile/lorenzo-nether.png";
import loreEnd from "@/assets/giuste/LorenzoEnd.png";

import work1 from "@/assets/giuste/motta-apartments-lake-como-website.png";
import work2 from "@/assets/giuste/fa.png";
import work3 from "@/assets/giuste/nikekek.png";
import work4 from "@/assets/giuste/utopia-travis-scott-fanart (1).png";
import work5 from "@/assets/giuste/giusto4.png";
import work6 from "@/assets/giuste/locandinapo-01.webp";
import work7 from "@/assets/giuste/motta.png";
import work8 from "@/assets/giuste/fogo.png";
import work9 from "@/assets/giuste/fotog2.png";

export type DimensionId = "nether" | "end";

export type Work = {
  id: string;
  name: string;
  type: string;
  year: string;
  image: string;
  tint: string;
  size: "lg" | "md" | "sm";
  role: string;
  stack: string[];
  description: string;
  concept: string;
  palette: string[];
  coords: [number, number, number];
};

export type DimensionContent = {
  id: DimensionId;
  name: string;
  brand: string;
  dimensionTag: string;
  nav: { href: string; label: string }[];
  status: string[];
  hero: {
    label: string;
    titleA: string;
    titleItalic: string;
    titleB: string;
    subtitle: string;
    scrollHint: string;
    image: string;
  };
  transition: { label: string; line: string; italic: string };
  works: {
    label: string;
    title: string;
    italic: string;
    titleEnd: string;
    tagline: string;
    items: Work[];
  };
  origin: { label: string; lineA: string; italic: string; footer: string };
  lore: {
    label: string;
    titleA: string;
    italic: string;
    titleB: string;
    image: string;
    entityTag: string;
    fields: { label: string; value: string }[];
  };
  cta: {
    label: string;
    titleA: string;
    italic: string;
    button: string;
    email: string;
    availability: string;
    quote: string;
  };
};

const sharedNav = [
  { href: "#works", label: "Lavori" },
  { href: "#origine", label: "Chi sono" },
  { href: "#architetto", label: "Profilo" },
  { href: "#contatto", label: "Contatti" },
];

// Tinte Nether (viola/ambra) e End (ciano/violetto chiaro)
const tNether = {
  violet: "oklch(0.62 0.27 320 / 0.28)",
  ember: "oklch(0.7 0.23 40 / 0.25)",
  deep: "oklch(0.5 0.25 300 / 0.32)",
};
const tEnd = {
  cyan: "oklch(0.78 0.15 195 / 0.22)",
  gold: "oklch(0.88 0.12 95 / 0.18)",
  pale: "oklch(0.82 0.08 280 / 0.2)",
};

// 9 lavori reali — descrizioni placeholder che Lorenzo sostituirà
const baseWorks: Omit<Work, "tint">[] = [
  {
    id: "01",
    name: "Motta Apartments",
    type: "Web Design · Hospitality",
    year: "2025",
    image: work1,
    size: "lg",
    role: "UI/UX · Sviluppo",
    stack: ["React", "Custom CSS", "Framer"],
    description:
      "Design e sviluppo per Motta Apartments sul Lago di Como. Un'interfaccia pulita ed elegante per un'esperienza di prenotazione premium.",
    concept: "Calma, materia e lusso discreto.",
    palette: ["#f7efe2", "#c89b5a", "#3a342d"],
    coords: [384, -12, 742],
  },
  {
    id: "02",
    name: "Monogramma LM",
    type: "Brand Identity",
    year: "2025",
    image: work2,
    size: "md",
    role: "Logo Design",
    stack: ["Illustrator", "Figma"],
    description:
      "Monogramma personale (Lorenzo Mazzei) costruito con la penna di Illustrator. Una sintesi tra le iniziali LM e un profilo architettonico.",
    concept: "Forma, casa, firma.",
    palette: ["#1a1a1a", "#ffffff"],
    coords: [128, 64, 312],
  },
  {
    id: "03",
    name: "Nike Air Max 97",
    type: "3 Post Carosello · Scolastico",
    year: "2024",
    image: work3,
    size: "lg",
    role: "Concept · Design",
    stack: ["Photoshop", "Indesign"],
    description:
      "Progetto scolastico: 3 post carosello dedicati alle Nike Air Max 97. Studio della tipografia e del ritmo visivo urbano.",
    concept: "Velocità e cultura street.",
    palette: ["#5832b8", "#7df0ff", "#2a221a"],
    coords: [902, 18, -204],
  },
  {
    id: "04",
    name: "Utopia — Flyer",
    type: "Flyer · Scolastico",
    year: "2024",
    image: work4,
    size: "md",
    role: "Digital Art",
    stack: ["Procreate", "Photoshop"],
    description:
      "Flyer realizzato per scuola ispirato all'universo di Utopia. Composizione dinamica che esplora mondi onirici paralleli.",
    concept: "Flyer onirico.",
    palette: ["#3a1450", "#c0294a", "#e8d2d2"],
    coords: [-48, 92, 580],
  },
  {
    id: "05",
    name: "Nike — Linear Branding",
    type: "Identity Design",
    year: "2025",
    image: work5,
    size: "sm",
    role: "Art Direction",
    stack: ["Illustrator"],
    description:
      "Studio di branding lineare realizzato sempre per Nike, focalizzato sulla sintesi delle forme e la dinamicità delle linee.",
    concept: "Pulitura formale.",
    palette: ["#070512", "#5832b8", "#7df0ff"],
    coords: [612, -40, 88],
  },
  {
    id: "06",
    name: "Vignaioli e Vini",
    type: "Poster · Evento",
    year: "2025",
    image: work6,
    size: "sm",
    role: "Layout",
    stack: ["Illustrator", "Photoshop"],
    description:
      "Locandina per l'evento Vignaioli e Vini. Un equilibrio tra tipografia espressiva e illustrazione grafica.",
    concept: "Vino e comunità.",
    palette: ["#1b3a3a", "#7d2ad8", "#9ef0d6"],
    coords: [-712, 8, 433],
  },
  {
    id: "07",
    name: "Motta — Logo Design",
    type: "Logo · Branding",
    year: "2025",
    image: work7,
    size: "md",
    role: "Designer",
    stack: ["Illustrator"],
    description:
      "Design del logo per una struttura di appartamenti. Una sintesi visiva che trasmette ospitalità e cura del dettaglio.",
    concept: "Sintesi visiva.",
    palette: ["#0a0a14", "#c0294a", "#e8d2d2"],
    coords: [256, 12, -88],
  },
  {
    id: "08",
    name: "Vintage Vehicles",
    type: "Web Design · Automotive",
    year: "2025",
    image: work8,
    size: "lg",
    role: "Creative Direction",
    stack: ["React", "Custom CSS"],
    description:
      "Sito web per la vendita di macchine d'epoca. Un catalogo digitale raffinato progettato per veicoli storici e da collezione.",
    concept: "Vintage e motori.",
    palette: ["#1a1f1a", "#b94a4a", "#f4f1ec"],
    coords: [-256, 4, 240],
  },
  {
    id: "09",
    name: "Vela — Sunglasses",
    type: "Web Design · E-commerce",
    year: "2025",
    image: work9,
    size: "md",
    role: "Concept",
    stack: ["React", "UI/UX"],
    description:
      "Sito web creato per la vendita di occhiali da sole italiani. Estetica editoriale e focus sulla presentazione del prodotto.",
    concept: "Vela Sunglasses.",
    palette: ["#ffffff", "#1a1a1a", "#000000"],
    coords: [88, 0, 312],
  },
];

// Split: 6 lavori nel Nether (i primi 6) e 6 lavori nell'End (gli ultimi 6, con sovrapposizione di 3)
const netherSource = baseWorks.slice(0, 6);
const endSource = baseWorks.slice(3, 9);

const netherTints = [tNether.violet, tNether.ember, tNether.deep, tNether.violet, tNether.deep, tNether.violet];
const endTints = [tEnd.cyan, tEnd.gold, tEnd.pale, tEnd.gold, tEnd.pale, tEnd.cyan];

const netherItems: Work[] = netherSource.map((w, i) => ({ ...w, tint: netherTints[i] }));
const endItems: Work[] = endSource.map((w, i) => ({ ...w, tint: endTints[i] }));

export const nether: DimensionContent = {
  id: "nether",
  name: "Nether",
  brand: "◆ PORTFOLIO LORENZO MAZZEI",
  dimensionTag: "[ DIM_01 ]",
  nav: sharedNav,
  status: [
    "PORTFOLIO · ONLINE",
    "DIMENSIONE 01 · ATTIVA",
    "LORENZO MAZZEI",
  ],
  hero: {
    label: "◇ Portfolio · Lorenzo Mazzei · MMXXVI ◇",
    titleA: "Portfolio",
    titleItalic: "Digitale",
    titleB: ".",
    subtitle:
      "Grafica, siti web e video editing. Un portfolio personale pensato come un'esperienza, non come una vetrina.",
    scrollHint: "scorri per esplorare",
    image: heroNether,
  },
  transition: {
    label: "◇ Dimensione 01 ◇",
    line: "Design, codice e immagini.",
    italic: "Tre linguaggi, una firma.",
  },
  works: {
    label: `◇ ${String(netherItems.length).padStart(2, "0")} Lavori`,
    title: "Progetti",
    italic: "selezionati",
    titleEnd: ".",
    tagline:
      "Una selezione di lavori tra grafica, web e video editing. Clicca su una card per vedere i dettagli.",
    items: netherItems,
  },
  origin: {
    label: "◇ Origine ◇",
    lineA: "Idee che diventano",
    italic: "esperienze.",
    footer: "DAL 2019",
  },
  lore: {
    label: "◇ Profilo",
    titleA: "Lorenzo Mazzei,",
    italic: " 18 anni",
    titleB: ". Da Como. Mi occupo di grafica, siti web e video editing.",
    image: loreNether,
    entityTag: "◇ PROFILO_01",
    fields: [
      {
        label: "CHI SONO",
        value:
          "Ho 18 anni e vivo a Como. Da sempre appassionato di grafica e programmazione, lavoro come designer e sviluppatore.",
      },
      {
        label: "COSA FACCIO",
        value:
          "Grafica, siti web e video editing. Curo l'intero processo: dall'idea al risultato finale.",
      },
      {
        label: "FORMAZIONE",
        value: "ITIS Da Vinci-Ripamonti, Como · Certificazione EIPASS 7 Moduli.",
      },
      {
        label: "STUDIO",
        value: "Portfolio Digitale — il mio progetto personale di design e sviluppo.",
      },
    ],
  },
  cta: {
    label: "◇ Contatti ◇",
    titleA: "Lavoriamo",
    italic: "insieme",
    button: "▸ Scrivimi",
    email: "info.singularityy@gmail.com",
    availability: "Como · +39 348 866 4662",
    quote: "“Ogni progetto è un'idea che prende forma.”",
  },
};

export const end: DimensionContent = {
  id: "end",
  name: "End",
  brand: "◇ PORTFOLIO LORENZO MAZZEI",
  dimensionTag: "[ DIM_02 ]",
  nav: sharedNav,
  status: [
    "PORTFOLIO · ONLINE",
    "DIMENSIONE 02 · ATTIVA",
    "LORENZO MAZZEI",
  ],
  hero: {
    label: "◇ Portfolio · Lorenzo Mazzei · MMXXVI ◇",
    titleA: "Un'altra",
    titleItalic: "dimensione",
    titleB: ".",
    subtitle:
      "Progetti di grafica, web e video editing presentati in una chiave visiva diversa. Stesso lavoro, nuova atmosfera.",
    scrollHint: "scorri per esplorare",
    image: heroEnd,
  },
  transition: {
    label: "◇ Sezione 02 ◇",
    line: "Dal concept",
    italic: "alla consegna.",
  },
  works: {
    label: `◇ ${String(endItems.length).padStart(2, "0")} Lavori`,
    title: "Progetti",
    italic: "selezionati",
    titleEnd: ".",
    tagline:
      "Una selezione di lavori tra grafica, siti web e video editing. Clicca su una card per vedere i dettagli.",
    items: endItems,
  },
  origin: {
    label: "◇ Origine ◇",
    lineA: "Cura, dettaglio,",
    italic: "atmosfera.",
    footer: "DAL 2019",
  },
  lore: {
    label: "◇ Profilo",
    titleA: "Lorenzo Mazzei,",
    italic: " stessa storia",
    titleB: ", presentata in una chiave diversa. Grafica, web e video editing.",
    image: loreEnd,
    entityTag: "◇ PROFILO_02",
    fields: [
      {
        label: "CHI SONO",
        value:
          "18 anni, da Como. Designer e sviluppatore dietro Portfolio Digitale.",
      },
      {
        label: "COSA FACCIO",
        value:
          "Grafica, siti web e video editing — dal concept alla consegna.",
      },
      {
        label: "FORMAZIONE",
        value: "ITIS Da Vinci-Ripamonti · EIPASS 7 Moduli.",
      },
      {
        label: "STUDIO",
        value: "Portfolio Digitale — design e sviluppo su commissione.",
      },
    ],
  },
  cta: {
    label: "◇ Contatti ◇",
    titleA: "Parliamo del tuo",
    italic: "progetto",
    button: "▸ Scrivimi",
    email: "info.singularityy@gmail.com",
    availability: "Como · +39 348 866 4662",
    quote: "“Stessa firma. Un'altra dimensione.”",
  },
};

export const dimensions: Record<DimensionId, DimensionContent> = { nether, end };
