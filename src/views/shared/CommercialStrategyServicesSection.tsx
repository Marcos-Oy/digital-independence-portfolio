import type { ReactNode } from "react";
import ScrollReveal from "@/views/shared/ScrollReveal";
import ServiceTechLogos from "@/views/shared/ServiceTechLogos";
import { Compass, HandCoins, Megaphone, Palette } from "lucide-react";

export const COMMERCIAL_STRATEGY_SERVICES = [
  {
    icon: Compass,
    title: "Nicho y estrategia",
    items: [
      { title: "Identificación de nicho", desc: "A quién le vendes, qué problema le resuelves y cuánto está dispuesto a pagar." },
      { title: "Posicionamiento", desc: "Por qué elegirte a ti y no a otro, dicho en una frase que tu cliente entienda." },
      { title: "Asesoría en marketing digital", desc: "Qué canales usar, en qué orden y con qué presupuesto, según tu etapa." },
    ],
  },
  {
    icon: Palette,
    title: "Imagen de tu negocio",
    items: [
      { title: "Logo y tipo de logo", desc: "Revisamos el que tienes o definimos el que necesitas, y dónde debe funcionar." },
      { title: "Colorimetría", desc: "Una paleta con sentido para tu rubro, legible en pantalla y en impreso." },
      { title: "Imagen coherente", desc: "Tipografía, fotos y tono iguales en tu web, tus redes y tus cotizaciones." },
    ],
  },
  {
    icon: Megaphone,
    title: "Atraer clientes",
    items: [
      { title: "Cuentas publicitarias", desc: "Creación y orden de tus cuentas de anuncios: accesos, medición, presupuesto y lectura de resultados." },
      { title: "Estrategia de contenido", desc: "Temas, formatos y calendario pensados para tu nicho, no para llenar el muro." },
      { title: "Landing pages", desc: "Una página con un solo objetivo: que el visitante te escriba, agende o compre." },
      { title: "Páginas web y posicionamiento", desc: "Qué debe decir tu sitio y cómo aparecer en Google cuando te buscan." },
    ],
  },
  {
    icon: HandCoins,
    title: "Vender y cobrar",
    items: [
      { title: "Consultoría en CRM", desc: "Elección y puesta en orden del CRM, para que ningún contacto quede sin seguimiento." },
      { title: "Preparación de llamadas de venta", desc: "Guion, preguntas y cierre, practicados antes de hablar con el cliente." },
      { title: "Manejo de objeciones", desc: "Respuestas honestas para «está caro», «lo voy a pensar» y las que más escuchas." },
      { title: "Pasarelas, POS y cuentas bancarias", desc: "Comparamos comisiones, plazos de abono y requisitos para que cobrar sea simple." },
    ],
  },
];

interface CommercialStrategyServicesSectionProps {
  tone?: "muted" | "background";
  cta?: ReactNode;
}

const CommercialStrategyServicesSection = ({ tone = "muted", cta }: CommercialStrategyServicesSectionProps) => (
  <section id="asesorias-comerciales" className={`py-16 md:py-24 ${tone === "muted" ? "bg-muted" : "bg-background"} scroll-mt-20`}>
    <div className="container mx-auto px-4 max-w-6xl">
      <ScrollReveal className="text-center mb-12 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-secondary bg-secondary/10 border border-secondary/25 px-4 py-1.5 rounded-full">
          Asesorías comerciales digitales
        </span>
        <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
          Desde definir a quién le vendes hasta recibir el pago
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          Puedes tomar el recorrido completo o solo la asesoría que te falta hoy.
        </p>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-6">
        {COMMERCIAL_STRATEGY_SERVICES.map((group, i) => (
          <ScrollReveal key={group.title} delay={(i % 2) * 80}>
            <article className="h-full bg-card border border-border rounded-2xl p-6 md:p-8 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex w-10 h-10 rounded-lg gradient-brand items-center justify-center shadow-brand shrink-0">
                  <group.icon className="w-4.5 h-4.5 text-primary-foreground" strokeWidth={1.8} />
                </span>
                <h3 className="font-heading font-bold text-lg md:text-xl text-foreground">{group.title}</h3>
              </div>
              <ul className="space-y-5">
                {group.items.map((item) => (
                  <li key={item.title}>
                    <h4 className="font-heading font-semibold text-sm md:text-base text-foreground mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <ServiceTechLogos slug="estrategia-comercial" />
      {cta && <div className="text-center mt-12">{cta}</div>}
    </div>
  </section>
);

export default CommercialStrategyServicesSection;
