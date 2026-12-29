import type { ChatMessage } from "./chatMessage";

export type { ChatMessage };

// ── Audio pop ────────────────────────────────────────────────────────────────

const buildPopWavDataUri = (): string => {
  const sampleRate = 44100;
  const duration = 0.22;
  const total = Math.floor(sampleRate * duration);
  const buffer = new ArrayBuffer(44 + total * 2);
  const view = new DataView(buffer);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF"); view.setUint32(4, 36 + total * 2, true);
  writeStr(8, "WAVE"); writeStr(12, "fmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, 1, true); view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true);
  view.setUint16(34, 16, true); writeStr(36, "data");
  view.setUint32(40, total * 2, true);
  for (let i = 0; i < total; i++) {
    const t = i / sampleRate;
    const freq = 500 + (1100 - 500) * (t / duration);
    const env = Math.exp(-t * 14);
    const sample = env * (0.6 * Math.sin(2 * Math.PI * freq * t) + 0.3 * Math.sin(2 * Math.PI * (freq * 0.5) * t));
    view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sample)) * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return "data:audio/wav;base64," + btoa(binary);
};

let popDataUri: string | null = null;
let popAudioPool: HTMLAudioElement[] = [];
let poolIdx = 0;
let primed = false;

const getPopUri = () => { if (!popDataUri) popDataUri = buildPopWavDataUri(); return popDataUri; };

export const unlockChatAudio = () => {
  if (primed) return;
  const uri = getPopUri();
  popAudioPool = Array.from({ length: 3 }, () => {
    const a = new Audio(uri); a.volume = 0.9; a.preload = "auto"; a.muted = true;
    a.play().then(() => { a.pause(); a.currentTime = 0; a.muted = false; }).catch(() => { a.muted = false; });
    return a;
  });
  primed = true;
};

export const playChatPopSound = () => {
  try {
    if (!primed) unlockChatAudio();
    const audio = popAudioPool[poolIdx % popAudioPool.length] ?? new Audio(getPopUri());
    poolIdx++; audio.currentTime = 0; audio.volume = 0.9;
    const p = audio.play();
    if (p && typeof p.catch === "function") p.catch(() => { });
  } catch { /* audio no disponible en este navegador */ }
};

// ── Preguntas sugeridas ───────────────────────────────────────────────────────

export const SUGGESTED_QUESTIONS = [
  "¿Qué es - MOT[IA]RZO - LABS?",
  "¿Cómo funciona el diagnóstico inicial?",
  "¿En qué áreas de servicio trabajan?",
  "¿Hacen sitios web y software a medida?",
  "¿Qué incluye Arquitectura TI?",
  "¿Trabajan con PyMEs y sector público?",
  "¿Qué es la IA Corporativa?",
  "¿Cómo agendo un diagnóstico gratis?",
];

export const pickRandom = <T,>(arr: T[], n: number): T[] => {
  const copy = [...arr]; const out: T[] = [];
  while (out.length < n && copy.length) out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  return out;
};

// ── Preguntas sugeridas por servicio ────────────────────────────────────────
// Al abrir el chat en la página de un servicio (/servicios/:slug) o en su
// landing (/landing/servicio/:slug), se muestran estas 3 preguntas en vez del
// pool genérico, para que el saludo inicial hable del servicio que la
// persona ya está mirando. Las claves son los slugs de src/models/services.ts.
const SERVICE_SUGGESTED_QUESTIONS: Record<string, string[]> = {
  "presencia-digital": [
    "¿Hacen sitios web y posicionamiento SEO?",
    "¿Qué incluye la creación de una página web?",
    "¿Cuánto demora tener mi sitio listo?",
  ],
  "desarrollo-software": [
    "¿Hacen sitios web y software a medida?",
    "¿Qué tipo de sistemas pueden desarrollar?",
    "¿Cómo funciona el diagnóstico de un proyecto de software?",
  ],
  "ciberseguridad": [
    "¿Qué incluye el servicio de ciberseguridad?",
    "¿Hacen red team o pentesting?",
    "¿Cumplen con la Ley de Ciberseguridad chilena?",
  ],
  "vigilancia-innovacion": [
    "¿Qué es la Vigilancia e Innovación Tecnológica?",
    "¿Cómo funciona el informe mensual?",
    "¿Qué tendencias monitorean?",
  ],
  "optimizacion-costos-ti": [
    "¿Cuánto puedo ahorrar en tecnología?",
    "¿Qué incluye la auditoría de costos TI?",
    "¿Revisan licencias y contratos cloud?",
  ],
  "arquitectura-ti": [
    "¿Qué incluye Arquitectura TI?",
    "¿Ordenan la tecnología que ya tengo?",
    "¿Configuran correo y dominio corporativo?",
  ],
  "transformacion-digital": [
    "¿Qué es la Transformación Digital?",
    "¿Cómo digitalizan procesos manuales?",
    "¿Incluye capacitación para mi equipo?",
  ],
  "direccion-ti": [
    "¿Qué hace un CTO externo?",
    "¿En qué se diferencia del soporte técnico?",
    "¿Ayudan a contratar talento TI?",
  ],
  "ia-corporativa": [
    "¿Qué es la IA Corporativa?",
    "¿Qué es un clon digital?",
    "¿Automatizan con N8N o ManyChat?",
  ],
  "ecosistemas-de-trabajo": [
    "¿Me conviene Google o Microsoft?",
    "¿Cuánto cuesta por persona?",
    "¿Windows, MacBook o Chromebook?",
  ],
  "estrategia-comercial": [
    "¿Qué incluye la asesoría comercial?",
    "¿Me ayudan con mi logo y mis colores?",
    "¿Cómo respondo cuando me dicen que está caro?",
  ],
  "migracion-administracion-nube": [
    "¿Migran a Azure, Google Cloud, Oracle Cloud o AWS?",
    "¿Qué incluye la administración de la nube?",
    "¿Cómo controlan los costos en la nube?",
  ],
  "integracion-plataformas": [
    "¿Qué es la Integración de Plataformas?",
    "¿Pueden conectar mi CRM con otros sistemas?",
    "¿Consolidan bases de datos dispersas?",
  ],
  "automatizacion-procesos": [
    "¿Qué procesos pueden automatizar?",
    "¿Trabajan con N8N o Power Automate?",
    "¿Cómo funciona el diagnóstico de automatización?",
  ],
  "dashboards-kpi": [
    "¿Qué incluyen los Dashboards y KPI?",
    "¿Con qué herramientas trabajan (Power BI, Looker)?",
    "¿Conectan mis fuentes de datos reales?",
  ],
};

// Determina qué 3 preguntas sugeridas mostrar según la ruta actual: en la
// página de un servicio o su landing, las preguntas de ese servicio; en
// cualquier otra ruta, 3 al azar del pool genérico. No restringe lo que se
// puede preguntar, solo qué chips aparecen al saludar.
export const getSuggestedQuestionsForPath = (pathname: string): string[] => {
  const match =
    pathname.match(/^\/servicios\/([^/]+)/) ??
    pathname.match(/^\/landing\/servicio\/([^/]+)/);
  if (match) {
    const slug = match[1];
    const forService = SERVICE_SUGGESTED_QUESTIONS[slug];
    if (forService) return forService;
  }
  return pickRandom(SUGGESTED_QUESTIONS, 3);
};

// ── API del chat ──────────────────────────────────────────────────────────────

const SUPA_URL =
  import.meta.env.VITE_SUPABASE_URL || "https://rixyvhofpietdsomjbwj.supabase.co";
// Fallback hardcodeado: en Cloudflare Pages el .env no existe y las VITE_*
// quedan undefined. La anon key es publishable (segura en cliente).
const SUPA_ANON_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJpeHl2aG9mcGlldGRzb21qYndqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyNjI3OTEsImV4cCI6MjA5MDgzODc5MX0.4g-ythW7dMO3wlyZPBPwSHvCDmgLqeXpzBbfn1IZJ98";
const CHAT_URL = `${SUPA_URL}/functions/v1/chat`;

export const streamChatResponse = async (
  history: ChatMessage[],
  onDelta: (fullTextSoFar: string) => void,
): Promise<string> => {
  const resp = await fetch(CHAT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${SUPA_ANON_KEY}` },
    body: JSON.stringify({ messages: history }),
  });

  if (!resp.ok || !resp.body) throw new Error(`HTTP ${resp.status}`);

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let assistantText = "";
  let streamDone = false;

  while (!streamDone) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let nl: number;
    while ((nl = buffer.indexOf("\n")) !== -1) {
      let line = buffer.slice(0, nl);
      buffer = buffer.slice(nl + 1);
      if (line.endsWith("\r")) line = line.slice(0, -1);
      if (!line || line.startsWith(":")) continue;
      if (!line.startsWith("data: ")) continue;
      const jsonStr = line.slice(6).trim();
      if (jsonStr === "[DONE]") { streamDone = true; break; }
      try {
        const parsed = JSON.parse(jsonStr);
        const delta = parsed.choices?.[0]?.delta?.content as string | undefined;
        if (delta) {
          assistantText += delta;
          onDelta(assistantText);
        }
      } catch {
        buffer = line + "\n" + buffer;
        break;
      }
    }
  }

  if (!assistantText) throw new Error("Empty response");
  return assistantText;
};
