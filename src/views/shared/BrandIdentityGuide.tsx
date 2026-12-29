import type { ReactNode } from "react";
import ScrollReveal from "@/views/shared/ScrollReveal";

/** Marca ficticia («Brisa») para mostrar los tipos de logo con un ejemplo. Los
 * colores son parte del ejemplo, por eso no usan los tokens del sitio. */
const Leaf = ({ className = "", color = "#0f766e" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
    <path d="M40 8C20 8 8 18 8 32c0 3 .6 5.600 1.600 8C14 28 22 22 32 18 24 24 17 31 14 42c16 1 26-10 26-34Z" fill={color} />
  </svg>
);

const LOGO_TYPES: { name: string; desc: string; sample: ReactNode }[] = [
  {
    name: "Logotipo",
    desc: "Solo letras. Sirve cuando el nombre es corto y quieres que lo recuerden.",
    sample: <span className="font-heading font-extrabold text-4xl text-[#0f766e] tracking-tight">brisa</span>,
  },
  {
    name: "Isotipo",
    desc: "Solo símbolo. Funciona como ícono cuando la marca ya es conocida.",
    sample: <Leaf className="w-16 h-16" />,
  },
  {
    name: "Imagotipo",
    desc: "Símbolo y nombre que pueden separarse. El más flexible para un negocio que parte.",
    sample: (
      <span className="flex items-center gap-2">
        <Leaf className="w-11 h-11" />
        <span className="font-heading font-extrabold text-3xl text-[#0f766e] tracking-tight">brisa</span>
      </span>
    ),
  },
  {
    name: "Isologo",
    desc: "Símbolo y nombre en una sola pieza, como un sello. Cuida que se lea en tamaño chico.",
    sample: (
      <span className="w-24 h-24 rounded-full bg-[#0f766e] flex flex-col items-center justify-center">
        <Leaf className="w-8 h-8" color="#ffffff" />
        <span className="font-heading font-extrabold text-lg text-white leading-none">brisa</span>
      </span>
    ),
  },
];

const COLORS = [
  { name: "Azul", hex: "#1d4ed8", use: "Confianza. Frecuente en finanzas, salud y tecnología." },
  { name: "Verde", hex: "#15803d", use: "Bienestar y naturaleza. Alimentos, ecología, salud." },
  { name: "Rojo", hex: "#dc2626", use: "Energía y urgencia. Comida, ofertas, deporte." },
  { name: "Amarillo", hex: "#facc15", use: "Cercanía y optimismo. Resalta, pero cuesta leerlo sobre blanco." },
  { name: "Negro", hex: "#171717", use: "Sobriedad y exclusividad. Moda, diseño, servicios premium." },
];

const BrandIdentityGuide = () => (
  <section className="py-16 md:py-24 bg-background">
    <div className="container mx-auto px-4 max-w-6xl">
      <ScrollReveal className="text-center mb-12 max-w-3xl mx-auto">
        <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mb-5 leading-tight">
          ¿Sabes qué tipo de logo tienes y qué dicen tus colores?
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          Tu imagen habla antes que tú. Revisamos si comunica lo que vendes y si
          funciona igual de bien en un celular, un letrero y una boleta.
        </p>
      </ScrollReveal>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        {LOGO_TYPES.map((t, i) => (
          <ScrollReveal key={t.name} as="li" delay={i * 70}>
            <div translate="no" aria-hidden="true" className="notranslate h-40 rounded-2xl bg-tech-carousel border border-border flex items-center justify-center mb-4">
              {t.sample}
            </div>
            <h3 className="font-heading font-bold text-base text-foreground mb-1">{t.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
          </ScrollReveal>
        ))}
      </ul>

      <ScrollReveal>
        <h3 className="font-heading font-bold text-lg md:text-xl text-foreground mb-5">Colorimetría: lo que suele asociarse a cada color</h3>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-5 rounded-2xl overflow-hidden border border-border bg-card">
          {COLORS.map((c) => (
            <li key={c.name} className="flex lg:flex-col">
              <span aria-hidden="true" className="w-16 shrink-0 lg:w-full lg:h-20" style={{ backgroundColor: c.hex }} />
              <div className="p-4">
                <p className="font-heading font-bold text-sm text-foreground mb-1">{c.name}</p>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{c.use}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground mt-4">
          Son asociaciones habituales, no reglas. La paleta se decide según tu nicho,
          tu competencia y el contraste necesario para que se lea.
        </p>
      </ScrollReveal>
    </div>
  </section>
);

export default BrandIdentityGuide;
