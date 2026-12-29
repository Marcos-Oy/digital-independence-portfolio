export type Ecosystem = "google" | "microsoft" | "empate";
export type Device = "windows" | "macbook" | "chromebook";

export interface EcosystemOption {
  id: string;
  label: string;
  google?: number;
  microsoft?: number;
}

export interface EcosystemQuestion {
  id: string;
  question: string;
  options: EcosystemOption[];
}

export const ECOSYSTEM_QUESTIONS: EcosystemQuestion[] = [
  {
    id: "herramientas",
    question: "¿Con qué trabaja hoy la mayoría de tu equipo?",
    options: [
      { id: "office", label: "Excel avanzado, Word o Access", microsoft: 3 },
      { id: "navegador", label: "Gmail y documentos en el navegador", google: 2 },
      { id: "mezcla", label: "Una mezcla de todo" },
    ],
  },
  {
    id: "documentos",
    question: "¿Cómo trabajan los documentos?",
    options: [
      { id: "juntos", label: "Varias personas a la vez, en línea", google: 2 },
      { id: "archivos", label: "Archivos pesados, cada uno en su computador", microsoft: 2 },
      { id: "poco", label: "Usamos pocos documentos" },
    ],
  },
  {
    id: "programas",
    question: "¿Usan programas que se instalan en Windows, como contabilidad o ERP?",
    options: [
      { id: "si", label: "Sí, los necesitamos", microsoft: 1 },
      { id: "no", label: "No, todo es web", google: 1 },
      { id: "nose", label: "No estoy seguro" },
    ],
  },
  {
    id: "internet",
    question: "¿Cómo es la conexión donde trabajan?",
    options: [
      { id: "estable", label: "Estable casi siempre", google: 1 },
      { id: "inestable", label: "Se corta o trabajamos en terreno", microsoft: 1 },
    ],
  },
  {
    id: "tareas",
    question: "¿Qué hace la mayoría en el computador?",
    options: [
      { id: "oficina", label: "Trabajo de oficina general" },
      { id: "diseno", label: "Diseño, video o contenido" },
      { id: "web", label: "Correo, formularios y sistemas web" },
    ],
  },
];

export type EcosystemAnswers = Record<string, string>;

/** Orientación simple a partir de las respuestas. Devuelve null si falta alguna. */
export const recommendEcosystem = (
  answers: EcosystemAnswers,
): { ecosystem: Ecosystem; device: Device } | null => {
  let google = 0;
  let microsoft = 0;
  for (const q of ECOSYSTEM_QUESTIONS) {
    const option = q.options.find((o) => o.id === answers[q.id]);
    if (!option) return null;
    google += option.google ?? 0;
    microsoft += option.microsoft ?? 0;
  }

  const diff = microsoft - google;
  const ecosystem: Ecosystem = diff >= 2 ? "microsoft" : diff <= -2 ? "google" : "empate";

  // Un programa que exige Windows manda sobre cualquier preferencia de equipo.
  let device: Device = "windows";
  if (answers.programas !== "si") {
    if (answers.tareas === "diseno") device = "macbook";
    else if (answers.tareas === "web" && answers.programas === "no" && answers.herramientas !== "office") {
      device = "chromebook";
    }
  }
  return { ecosystem, device };
};

export const ECOSYSTEM_RESULTS: Record<Ecosystem, { title: string; desc: string }> = {
  google: {
    title: "Google Workspace parece calzar mejor",
    desc: "Tu equipo trabaja en línea y en conjunto. Gmail, Drive y Meet te darían una operación simple de administrar.",
  },
  microsoft: {
    title: "Microsoft 365 parece calzar mejor",
    desc: "Dependes de Excel, de programas de escritorio o de trabajar sin conexión. Outlook, OneDrive y Teams se integran mejor con eso.",
  },
  empate: {
    title: "Los dos te pueden servir",
    desc: "Tus respuestas no inclinan la balanza. Aquí deciden el costo de cambiarse, lo que tu equipo ya sabe usar y los equipos que tienes.",
  },
};

export const DEVICE_RESULTS: Record<Device, string> = {
  windows: "Equipo sugerido para la mayoría: notebook con Windows.",
  macbook: "Equipo sugerido para la mayoría: MacBook, sobre todo en los puestos de diseño y video.",
  chromebook: "Equipo sugerido para la mayoría: Chromebook, si confirmamos que todos tus sistemas funcionan en el navegador.",
};
