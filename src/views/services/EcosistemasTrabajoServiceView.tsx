import { Link } from "react-router-dom";
import PageMeta from "@/views/shared/PageMeta";
import SiteNavbarView from "@/views/SiteNavbarView";
import SiteFooterView from "@/views/SiteFooterView";
import ScrollReveal from "@/views/shared/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  GraduationCap,
  KeyRound,
  Laptop,
  Mail,
  RefreshCw,
  Rocket,
  Scale,
  ShieldCheck,
  Shuffle,
  Users,
  Wallet,
} from "lucide-react";
import { BOOKING_TRIGGER_CLASS } from "@/lib/booking";
import {
  BlobImage,
  AccentBlob,
  GlowOrb,
  RingLoop,
  SparkleDots,
  StripeAccent,
} from "@/views/shared/BackgroundBlobs";
import ParticleNetworkBackground from "@/views/shared/ParticleNetworkBackground";
import ServicePhoto from "@/views/shared/ServicePhoto";
import WorkEcosystemsSection from "@/views/shared/WorkEcosystemsSection";
import ecoHero from "@/assets/services/ia-cta.jpg";
import ecoProblema from "@/assets/services/dt-problema.jpg";
import ecoSolucion from "@/assets/services/td-solucion.jpg";
import ecoResultado from "@/assets/services/arq-resultado.jpg";
import ecoCta from "@/assets/services/dt-cta.jpg";

/* ------------------------------ content ------------------------------ */

const PROBLEMS = [
  { num: "01", title: "Correos gratuitos o mezclados", desc: "Unos usan Gmail personal, otros el correo del hosting, y tus clientes reciben mensajes desde cualquier parte." },
  { num: "02", title: "Pagas dos veces por lo mismo", desc: "Licencias de Google y de Microsoft al mismo tiempo, o planes caros para personas que solo leen correos." },
  { num: "03", title: "Archivos repartidos", desc: "Versiones distintas en el computador, en WhatsApp y en tres nubes. Nadie sabe cuál es la última." },
  { num: "04", title: "Equipos que no calzan", desc: "Se compró el computador por precio o por gusto, y después el programa que necesitabas no funciona." },
];

const SOLUTION_CONCEPTS = [
  { icon: Scale, title: "Comparación neutral", desc: "Miramos los dos ecosistemas con los mismos criterios." },
  { icon: Wallet, title: "Costo completo", desc: "Licencias, migración, capacitación y equipos." },
  { icon: Mail, title: "Correo bien hecho", desc: "Con tu dominio, protegido y bajo tu control." },
  { icon: Laptop, title: "Equipo por puesto", desc: "Windows, MacBook o Chromebook según la tarea." },
];

const PROCESS_STEPS = [
  { icon: FileSearch, title: "Diagnóstico", desc: "Vemos qué correos, programas, licencias y equipos tienes." },
  { icon: Scale, title: "Comparación", desc: "Contrastamos Google y Microsoft con tu operación real." },
  { icon: Wallet, title: "Costos", desc: "Calculamos el gasto por persona y el costo de cambiarse." },
  { icon: Laptop, title: "Equipos", desc: "Definimos qué computador necesita cada puesto." },
  { icon: RefreshCw, title: "Cambio ordenado", desc: "Planificamos el traslado de correos y archivos por etapas." },
  { icon: GraduationCap, title: "Puesta en marcha", desc: "Acompañamos a tu equipo en los primeros días de uso." },
];

const RESULT_POINTS = [
  "Una recomendación clara entre Google y Microsoft, con sus razones",
  "El costo mensual por persona y el costo de cambiarse, por escrito",
  "Correos con tu dominio, protegidos contra suplantación",
  "Archivos en un solo lugar, con permisos definidos",
  "Una lista de equipos sugeridos por puesto de trabajo",
  "Licencias ajustadas a lo que cada persona usa",
];

const FIT_ITEMS = [
  { icon: Rocket, title: "Estás formando tu empresa y necesitas correos con tu dominio." },
  { icon: Wallet, title: "Pagas licencias y no sabes si las usas." },
  { icon: Shuffle, title: "Tu equipo mezcla Google, Microsoft y cuentas personales." },
  { icon: Laptop, title: "Vas a comprar computadores y no quieres equivocarte." },
  { icon: Users, title: "Estás creciendo y cada ingreso o salida es un desorden." },
];

const TRUST_PRINCIPLES = [
  { icon: Scale, title: "Sin favoritos", desc: "Recomendamos lo que calza con tu operación, no una marca." },
  { icon: KeyRound, title: "Cuentas a tu nombre", desc: "El dominio, la administración y los datos quedan bajo tu control." },
  { icon: Wallet, title: "Costos a la vista", desc: "Incluimos lo que no aparece en el precio de la licencia." },
  { icon: ShieldCheck, title: "Cambiar solo si conviene", desc: "Si lo que tienes funciona, te diremos que lo ordenes y no que lo cambies." },
];

const FAQ_ITEMS = [
  { q: "¿Cuál es mejor, Google Workspace o Microsoft 365?", a: "Ninguno es mejor para todos. Google suele calzar con equipos que trabajan en línea y editan en conjunto. Microsoft suele calzar con quienes dependen de Excel avanzado, programas de Windows o trabajo sin conexión." },
  { q: "¿Puedo usar los dos?", a: "Se puede, y a veces tiene sentido: por ejemplo, correo en Google y Excel instalado para el área de finanzas. Lo importante es que sea una decisión y no un desorden que se paga doble." },
  { q: "¿Pierdo mis correos si me cambio?", a: "El traslado se planifica para copiar correos, contactos, calendarios y archivos antes de apagar lo anterior. Primero hacemos una prueba con pocas cuentas y revisamos que todo esté." },
  { q: "¿Puedo usar Outlook con Google, u Office en un MacBook?", a: "Sí. Outlook puede conectarse a una cuenta de Google Workspace, y Word, Excel y PowerPoint tienen versión para Mac. Lo que no existe para Mac es, por ejemplo, Power BI Desktop." },
  { q: "¿Un Chromebook sirve para mi empresa?", a: "Sirve si todo lo que usa esa persona funciona en el navegador. Si necesita un programa instalado en Windows, no es la opción correcta. Por eso lo definimos por puesto." },
  { q: "¿Las licencias y los computadores están incluidos?", a: "No. Las licencias se pagan al proveedor y quedan a tu nombre, y los equipos los compras donde prefieras. Nosotros entregamos la recomendación, el plan y el acompañamiento." },
];

/* ------------------------------ ui atoms ------------------------------ */

const PrimaryCta = ({ label, className = "", inverse = false }: { label: string; className?: string; inverse?: boolean }) => (
  <button
    className={`${BOOKING_TRIGGER_CLASS} inline-flex items-center gap-2 font-heading font-bold text-sm px-7 py-3.5 rounded-full shadow-brand hover:opacity-90 active:scale-[0.97] transition-all duration-200 ${
      inverse ? "bg-brand-foreground text-primary" : "gradient-brand text-primary-foreground"
    } ${className}`}
  >
    {label}
    <ArrowRight className="w-4 h-4" />
  </button>
);

const PillLabel = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-secondary bg-secondary/10 border border-secondary/25 px-4 py-1.5 rounded-full">
    {children}
  </span>
);

/* ------------------------------ view ------------------------------ */

const EcosistemasTrabajoServiceView = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Ecosistemas de Trabajo: Google o Microsoft | - MOT[IA]RZO - LABS"
        description="Te asesoramos para elegir entre Google Workspace y Microsoft 365 según tu operación y tus costos: correo corporativo, archivos, licencias y equipos Windows, MacBook o Chromebook."
        path="/servicios/ecosistemas-de-trabajo"
      />

      <SiteNavbarView />

      {/* ============ HERO ============ */}
      <section className="relative pt-24 sm:pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden bg-background">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="hero-orb w-96 h-96 bg-primary/8 top-1/4 -left-20 animate-float" />
          <div className="hero-orb w-72 h-72 bg-secondary/8 top-1/3 right-0 animate-float" style={{ animationDelay: "2s" }} />
          <div className="hero-orb w-56 h-56 bg-primary/5 bottom-1/4 left-1/3 animate-float-slow" style={{ animationDelay: "1s" }} />
          <AccentBlob shape={5} color="secondary" className="w-16 h-12 top-[18%] right-[18%] opacity-80 animate-float-slow" />
          <AccentBlob shape={2} className="w-8 h-11 bottom-[22%] left-[12%] opacity-70 animate-float" />
          <GlowOrb color="secondary" className="absolute w-12 h-12 md:w-16 md:h-16 top-[12%] left-[8%]" />
          <SparkleDots color="secondary" className="absolute w-64 h-64 bottom-[8%] right-[6%] text-white" />
          <ParticleNetworkBackground className="absolute inset-0 w-full h-full" density={70} />
        </div>
        <div className="relative container mx-auto px-4">

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <PillLabel>
                <Laptop className="w-3.5 h-3.5" />
                Ecosistemas de Trabajo
              </PillLabel>
                <Link
                  to="/#servicios"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary border border-border/60 hover:border-primary/50 bg-card/50 backdrop-blur-sm rounded-full pl-3 pr-3.5 py-1.5 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                  Volver a Servicios
                </Link>
              </div>
              <h1 className="font-heading font-extrabold text-[1.6rem] sm:text-3xl md:text-5xl text-foreground mt-3 mb-3 sm:mt-5 sm:mb-5 leading-[1.12] tracking-tight">
                ¿Google o Microsoft? Elige con qué va a trabajar tu empresa
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-5 sm:mb-8 max-w-xl">
                Comparamos los dos ecosistemas según tu operación y tus costos, dejamos tus correos bien hechos y te decimos si tu equipo necesita Windows, MacBook o Chromebook.
              </p>
              <div className="flex flex-wrap gap-3">
                <PrimaryCta label="Agendar diagnóstico" />
                <a
                  href="#proceso"
                  className="cta-estrella inline-flex items-center gap-2 border border-border text-foreground text-sm font-semibold px-6 py-3.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                >
                  Ver cómo trabajamos
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120} variant="scale" className="relative">
              <div className="relative pt-6 pr-4 pb-6 pl-4">
                <StripeAccent className="absolute -top-1 right-0 w-24 h-14 rounded-xl opacity-90" />
                <BlobImage
                  src={ecoHero}
                  shape={2}
                  alt="Dos personas comparando sus notebooks de trabajo en una oficina luminosa"
                  className="w-full lg:w-[min(100%,calc((100vh-15rem)*4/3))] lg:mx-auto aspect-[4/3] shadow-card-hover"
                />
                <RingLoop color="secondary" className="absolute -bottom-2 -left-2 w-24 h-24" />
                <AccentBlob shape={6} color="secondary" className="absolute bottom-4 right-4 w-7 h-5 opacity-80" />
              </div>
              <div className="absolute right-1 bottom-2 bg-card border border-border rounded-2xl px-4 py-3 shadow-card">
                <p className="font-heading font-extrabold text-sm text-foreground leading-none">Un ecosistema a tu medida</p>
                <p className="text-[11px] text-muted-foreground mt-1">Correo · Archivos · Equipos</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============ PROBLEMA ============ */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <PillLabel>El problema</PillLabel>
              <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
                Las herramientas se fueron sumando y nadie eligió
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Alguien abrió un Gmail, otra persona compró Office y los archivos quedaron repartidos. Cada decisión resolvió algo en su momento, pero hoy pagas de más, cuesta encontrar la información y no tienes claro quién controla las cuentas.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={120} variant="scale">
              <img
                src={ecoProblema}
                alt="Persona intentando resolver problemas con sus equipos y correos de trabajo"
                width={1280}
                height={960}
                loading="lazy"
                className="w-full rounded-3xl border border-border object-cover shadow-card"
              />
            </ScrollReveal>
          </div>

          <div className="mt-14 md:mt-16 border-t border-border">
            {PROBLEMS.map((p, i) => (
              <ScrollReveal key={p.num} delay={i * 80}>
                <div className="grid md:grid-cols-[auto_1fr_2fr] gap-3 md:gap-10 items-start py-7 border-b border-border">
                  <span className="font-heading font-extrabold text-3xl md:text-4xl text-primary/25 leading-none">
                    {p.num}
                  </span>
                  <h3 className="font-heading font-bold text-lg md:text-xl text-foreground">
                    {p.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SOLUCIÓN ============ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal variant="scale" className="relative order-last lg:order-first">
              <div className="relative pt-6 pr-4 pb-6 pl-4">
                <StripeAccent className="absolute -top-1 left-6 w-24 h-14 rounded-xl opacity-90" />
                <BlobImage
                  src={ecoSolucion}
                  shape={4}
                  alt="Consultor comparando alternativas de trabajo digital con un cliente frente a un notebook"
                  className="w-full aspect-[4/3] shadow-card-hover"
                />
                <RingLoop color="primary" className="absolute -bottom-2 -right-2 w-24 h-24" />
                <AccentBlob shape={3} className="absolute top-6 right-2 w-8 h-6 opacity-80" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <PillLabel>La solución</PillLabel>
              <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
                Una recomendación con razones, no por costumbre
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-9">
                Revisamos cómo trabaja tu equipo, qué programas usa y cuánto gastas. Con eso te decimos qué ecosistema te conviene, qué plan necesita cada persona y cómo cambiarte sin perder información.
              </p>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                {SOLUTION_CONCEPTS.map((c) => (
                  <div key={c.title} className="flex gap-3.5">
                    <span className="inline-flex w-11 h-11 rounded-xl bg-primary/8 border border-primary/15 items-center justify-center shrink-0">
                      <c.icon className="w-5 h-5 text-primary" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="font-heading font-bold text-sm md:text-base text-foreground mb-1">
                        {c.title}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                        {c.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <WorkEcosystemsSection cta={<PrimaryCta label="Agendar diagnóstico" />} />

      {/* ============ PROCESO ============ */}
      <section id="proceso" className="py-16 md:py-24 gradient-brand text-brand-foreground relative overflow-hidden scroll-mt-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--brand-foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--brand-foreground)) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative container mx-auto px-4 max-w-6xl">
          <ScrollReveal className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground/60 mb-3">
              Nuestro proceso
            </p>
            <h2 className="font-heading font-bold text-2xl md:text-4xl leading-tight">
              De la duda a un equipo trabajando ordenado
            </h2>
          </ScrollReveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-8 left-[9%] right-[9%] border-t-2 border-dashed border-brand-foreground/25"
            />
            <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
              {PROCESS_STEPS.map((s, i) => (
                <ScrollReveal key={s.title} delay={i * 70} as="li">
                  <div className="relative text-center">
                    <span className="relative z-10 inline-flex w-16 h-16 rounded-full bg-brand-foreground/15 backdrop-blur-sm items-center justify-center mb-4 ring-4 ring-brand-foreground/20 shadow-brand">
                      <s.icon className="w-6 h-6 text-brand-foreground" strokeWidth={1.7} />
                    </span>
                    <p className="font-heading font-bold text-sm mb-1.5">
                      {i + 1}. {s.title}
                    </p>
                    <p className="text-xs text-brand-foreground/70 leading-relaxed max-w-[180px] mx-auto">
                      {s.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ RESULTADO ============ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
                El resultado es un equipo que trabaja en el mismo lugar
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-7">
                Cada persona sabe dónde está la información, tus clientes reciben correos con tu dominio y tú sabes cuánto pagas y por qué.
              </p>
              <ul className="space-y-3.5">
                {RESULT_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-foreground text-sm md:text-base font-medium">
                    <span className="inline-flex w-6 h-6 rounded-full bg-secondary/15 items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-secondary" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={120} variant="scale" className="relative">
              <ServicePhoto src={ecoResultado} alt="Equipo trabajando en conjunto con sus herramientas digitales en una oficina luminosa" shape={2} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============ ¿PARA QUIÉN ES? ============ */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal className="text-center mb-14">
            <PillLabel>¿Para quién es este servicio?</PillLabel>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 leading-tight">
              Este servicio tiene sentido cuando…
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
            {FIT_ITEMS.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 70}>
                <div className="text-center">
                  <span className="inline-flex w-16 h-16 rounded-2xl bg-primary/8 border border-primary/15 items-center justify-center mb-4">
                    <item.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  </span>
                  <p className="font-heading font-semibold text-sm md:text-base text-foreground leading-snug max-w-[200px] mx-auto">
                    {item.title}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CONFIANZA ============ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mb-5 leading-tight">
                Primero cómo trabajas. Después, la marca
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Es común elegir por costumbre o por el precio de la licencia. Trabajamos al revés: primero miramos tu operación y el costo completo, y recién entonces hablamos de Google o Microsoft.
              </p>
            </ScrollReveal>

            <div className="space-y-8">
              {TRUST_PRINCIPLES.map((p, i) => (
                <ScrollReveal key={p.title} delay={i * 90}>
                  <div className="flex gap-5 items-start border-l-2 border-secondary pl-6">
                    <span className="inline-flex w-12 h-12 rounded-xl bg-primary/8 border border-primary/15 items-center justify-center shrink-0">
                      <p.icon className="w-5 h-5 text-primary" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="font-heading font-extrabold text-base md:text-lg uppercase tracking-[0.14em] text-foreground mb-1">
                        {p.title}
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 max-w-3xl">
          <ScrollReveal className="text-center mb-12">
            <PillLabel>Preguntas frecuentes</PillLabel>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 leading-tight">
              Lo que conviene saber antes de elegir
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`} className="border-border">
                  <AccordionTrigger className="text-left font-heading font-semibold text-sm md:text-base text-foreground hover:text-primary">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="relative py-16 md:py-24 gradient-brand text-brand-foreground overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 85% 50%, hsl(var(--secondary) / 0.15), transparent)",
          }}
        />
        <div className="relative container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <h2 className="font-heading font-extrabold text-2xl md:text-4xl leading-tight mb-5">
                ¿Sabes cuánto pagas por persona y qué usa de verdad?
              </h2>
              <p className="text-brand-foreground/80 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
                Agenda un diagnóstico y revisemos qué ecosistema, qué correos y qué equipos le convienen a tu empresa.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <PrimaryCta label="Agendar diagnóstico" inverse />
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-foreground/80 bg-brand-foreground/10 border border-brand-foreground/20 px-4 py-2.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  Primero tu operación. Después la licencia.
                </span>
              </div>
              <Link
                to="/#servicios"
                className="inline-flex items-center gap-2 mt-7 text-sm font-semibold text-brand-foreground/85 hover:text-brand-foreground underline underline-offset-4 decoration-brand-foreground/40 hover:decoration-brand-foreground transition-colors"
              >
                Ver todos los servicios
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={120} variant="scale">
              <div className="relative pt-6 pr-4 pb-6 pl-4">
                <StripeAccent className="absolute -top-1 right-0 w-24 h-14 rounded-xl opacity-90" />
                <BlobImage
                  src={ecoCta}
                  shape={4}
                  alt="Consultor y cliente dándose la mano después de definir su ecosistema de trabajo"
                  className="w-full aspect-[4/3] shadow-card-hover"
                />
                <RingLoop color="secondary" className="absolute -bottom-2 -left-2 w-24 h-24" />
                <AccentBlob shape={6} color="secondary" className="absolute bottom-4 right-4 w-7 h-5 opacity-80" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <SiteFooterView />
    </div>
  );
};

export default EcosistemasTrabajoServiceView;
