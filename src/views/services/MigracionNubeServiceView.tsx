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
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Blocks,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  CloudUpload,
  DatabaseBackup,
  DoorOpen,
  FileSearch,
  FlaskConical,
  KeyRound,
  Layers,
  LucideIcon,
  Network,
  PiggyBank,
  RefreshCw,
  Repeat,
  Scale,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  TrendingUp,
  Undo2,
  Unlock,
  Users,
  Waves,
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
import CloudProvidersSection, { CloudProviderLogos } from "@/views/shared/CloudProvidersSection";
import CloudServicesSection from "@/views/shared/CloudServicesSection";
import nubeHero from "@/assets/services/arq-hero.jpg";
import nubeProblema from "@/assets/services/arq-solucion.jpg";
import nubeSolucion from "@/assets/services/int-hero.jpg";
import nubeResultado from "@/assets/services/td-resultado.jpg";
import nubeCta from "@/assets/services/arq-cta.jpg";

/* ------------------------------ content ------------------------------ */

const PROBLEMS = [
  { num: "01", title: "Un solo punto de falla", desc: "Todo depende de un equipo físico en la oficina. Si falla el disco, se corta la luz o alguien lo apaga, se detiene el negocio." },
  { num: "02", title: "Inversión que se vence", desc: "Cada pocos años hay que comprar servidores nuevos, dimensionados para el peor día del año y casi vacíos el resto." },
  { num: "03", title: "Respaldos que nadie ha probado", desc: "Existe una copia en alguna parte, pero nadie ha intentado restaurarla ni sabe cuánto tardaría en volver a operar." },
  { num: "04", title: "Una nube sin dueño", desc: "O ya diste el paso, pero la factura crece cada mes y nadie sabe explicar qué recurso la está inflando." },
];

const SOLUTION_CONCEPTS = [
  { icon: ClipboardCheck, title: "Plan antes que traslado", desc: "Definimos qué se mueve, qué se queda y qué se retira, con costo estimado." },
  { icon: Waves, title: "Migración por oleadas", desc: "Partimos por cargas de bajo riesgo. Los sistemas críticos van después." },
  { icon: Undo2, title: "Siempre con reversa", desc: "Cada traslado tiene pruebas previas y un camino de vuelta definido." },
  { icon: Activity, title: "Administración mensual", desc: "Monitoreamos, respaldamos y ajustamos costos una vez en la nube." },
];

const MIGRATION_STRATEGIES = [
  { icon: CloudUpload, term: "Rehost", title: "Mover tal cual", desc: "El servidor pasa a una máquina virtual equivalente. Es lo más rápido y de menor riesgo, y permite dejar el equipo físico." },
  { icon: SlidersHorizontal, term: "Replatform", title: "Mover con ajustes", desc: "Se cambia una pieza por su versión administrada, por ejemplo la base de datos, sin rehacer la aplicación." },
  { icon: Boxes, term: "Rebuild", title: "Rediseñar", desc: "La aplicación se reconstruye con contenedores, microservicios o funciones serverless. Toma más tiempo y se justifica caso a caso." },
  { icon: Repeat, term: "Replace", title: "Reemplazar por SaaS", desc: "Si existe un servicio estándar que cubre la necesidad, conviene contratarlo en vez de seguir manteniendo software propio." },
  { icon: Server, term: "Retain", title: "Mantener donde está", desc: "Algunos sistemas deben quedarse en tu oficina por latencia, licencias o normativa. Los dejamos conectados al resto." },
  { icon: Trash2, term: "Retire", title: "Dar de baja", desc: "Lo que nadie usa no se migra. Se respalda, se documenta y se apaga." },
];

const CLOUD_MODELS = [
  { icon: Cloud, title: "Nube pública", desc: "Recursos de Azure, Google Cloud, Oracle Cloud o AWS que se pagan por uso. Es el punto de partida habitual para una PyME." },
  { icon: Network, title: "Nube híbrida", desc: "Una parte queda en tu infraestructura y otra en la nube, conectadas. Útil cuando hay equipos en planta o datos que no deben salir." },
  { icon: Layers, title: "Multi-cloud", desc: "Más de un proveedor, cada uno para lo que hace mejor. Suma complejidad, así que lo recomendamos solo con una razón concreta." },
];

interface ComparisonItem {
  icon: LucideIcon;
  text: string;
}

const UNMANAGED_ITEMS: ComparisonItem[] = [
  { icon: TrendingUp, text: "La factura sube y se descubre a fin de mes." },
  { icon: Unlock, text: "Accesos de personas que ya no trabajan contigo y almacenamiento expuesto a internet." },
  { icon: Trash2, text: "Máquinas, discos y copias que nadie usa, pero que se siguen cobrando." },
  { icon: AlertTriangle, text: "Los problemas se conocen cuando un cliente reclama." },
];

const MANAGED_ITEMS: ComparisonItem[] = [
  { icon: PiggyBank, text: "Presupuesto por área, alertas de consumo y revisión mensual del gasto." },
  { icon: KeyRound, text: "MFA, permisos mínimos por rol y datos cifrados." },
  { icon: SlidersHorizontal, text: "Recursos del tamaño que tu operación necesita, ajustados según el uso." },
  { icon: Activity, text: "Monitoreo con alertas y respaldos cuya restauración se prueba." },
];

const PROCESS_STEPS = [
  { icon: FileSearch, title: "Diagnóstico", desc: "Levantamos servidores, aplicaciones, datos y dependencias." },
  { icon: Scale, title: "Estrategia", desc: "Elegimos proveedor y tratamiento por sistema, con costo estimado." },
  { icon: Blocks, title: "Base segura", desc: "Preparamos cuentas, redes, accesos, respaldos y límites de gasto." },
  { icon: FlaskConical, title: "Piloto", desc: "Migramos primero una carga de bajo riesgo y medimos el resultado." },
  { icon: CloudUpload, title: "Oleadas", desc: "Trasladamos el resto por grupos, con validación y plan de reversa." },
  { icon: RefreshCw, title: "Administración", desc: "Operamos, optimizamos costos e informamos cada mes." },
];

const RESULT_POINTS = [
  "Sistemas disponibles desde cualquier lugar, sin depender de un equipo en la oficina",
  "Capacidad que sube o baja según la demanda real",
  "Gasto mensual visible, con presupuesto y alertas",
  "Respaldos automáticos con recuperación probada",
  "Accesos ordenados por rol y protegidos con MFA",
  "Cuentas en la nube a nombre de tu empresa, con documentación completa",
];

const FIT_ITEMS = [
  { icon: Server, title: "Tu servidor está por cumplir su vida útil y te cotizaron uno nuevo." },
  { icon: DatabaseBackup, title: "No sabes cuánto tardarías en volver a operar si pierdes tus datos." },
  { icon: TrendingUp, title: "Ya estás en la nube y la factura crece sin explicación." },
  { icon: Users, title: "Tu equipo trabaja a distancia y el sistema solo funciona en la oficina." },
  { icon: Unlock, title: "Nadie en tu empresa administra la nube de forma permanente." },
];

const TRUST_PRINCIPLES = [
  { icon: Scale, title: "Independencia", desc: "Recomendamos el proveedor que calza con tu caso. A veces la respuesta es no migrar un sistema." },
  { icon: DoorOpen, title: "Salida definida", desc: "Dejamos por escrito cómo cambiar de proveedor y qué dependencias aceptas de forma consciente." },
  { icon: ShieldCheck, title: "Responsabilidad compartida", desc: "El proveedor protege su infraestructura. Los datos, accesos y configuración son de tu lado, y ahí trabajamos contigo." },
  { icon: PiggyBank, title: "Costos desde el día uno", desc: "Los límites de gasto se configuran antes de mover la primera carga, no después de la primera sorpresa." },
];

const FAQ_ITEMS = [
  { q: "¿Azure, Google Cloud, Oracle Cloud o AWS? ¿Cuál me conviene?", a: "Depende de lo que ya usas. Azure suele calzar con empresas que trabajan con Microsoft 365 y Windows Server; Google Cloud, con proyectos de datos e inteligencia artificial; Oracle Cloud, con bases de datos y ERP de Oracle; y AWS, con necesidades muy variadas. Lo definimos en el diagnóstico comparando costos, integración, soporte y normativa." },
  { q: "¿Mis sistemas van a dejar de funcionar durante la migración?", a: "Puede haber una ventana de corte breve, sobre todo al mover bases de datos. La acordamos contigo, la ensayamos antes y la programamos en un horario de bajo uso. No prometemos cero interrupción sin haber revisado el sistema." },
  { q: "¿Voy a pagar menos en la nube?", a: "No siempre. Mover servidores tal cual, sin ajustarlos, puede salir más caro que mantenerlos. Por eso estimamos el costo mensual antes de migrar y, una vez en la nube, ajustamos tamaños, apagamos lo que sobra y usamos reservas cuando convienen." },
  { q: "¿Mis datos pueden quedar en Chile?", a: "Sí. Azure, Google Cloud, Oracle Cloud y AWS tienen centros de datos en el país. No todos sus servicios están disponibles en cada región, así que confirmamos dónde queda cada dato antes de diseñar, considerando la Ley 21.719 de Protección de Datos Personales." },
  { q: "¿El pago al proveedor de nube está incluido?", a: "No. El consumo lo factura directamente el proveedor a tu empresa, con cuentas a tu nombre. Nuestro servicio cubre la migración y la administración, y así siempre ves cuánto pagas por cada cosa." },
  { q: "Ya estoy en la nube. ¿Pueden administrar lo que tengo?", a: "Sí. Partimos por revisar costos, accesos, respaldos y configuración del entorno actual, corregimos lo urgente y luego seguimos con la administración mensual." },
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

const MigracionNubeServiceView = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Migración y Administración de la Nube | - MOT[IA]RZO - LABS"
        description="Migramos tus servidores, aplicaciones y bases de datos a Azure, Google Cloud, Oracle Cloud o AWS, y administramos costos, accesos y respaldos cada mes. Servicio para empresas en Chile."
        path="/servicios/migracion-administracion-nube"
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
                <Cloud className="w-3.5 h-3.5" />
                Migración y Administración de la Nube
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
                Lleva tu empresa a la nube con un plan, y con alguien que la administre
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-5 sm:mb-8 max-w-xl">
                Migramos tus servidores, aplicaciones y bases de datos a Azure, Google Cloud, Oracle Cloud o AWS. Después seguimos a cargo de los costos, los accesos y los respaldos.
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
                  src={nubeHero}
                  shape={2}
                  alt="Consultor explicando en una pizarra una arquitectura de nube con servidores, bases de datos y dispositivos"
                  className="w-full lg:w-[min(100%,calc((100vh-15rem)*4/3))] lg:mx-auto aspect-[4/3] shadow-card-hover"
                />
                <RingLoop color="secondary" className="absolute -bottom-2 -left-2 w-24 h-24" />
                <AccentBlob shape={6} color="secondary" className="absolute bottom-4 right-4 w-7 h-5 opacity-80" />
              </div>
              <CloudProviderLogos className="relative z-10 -mt-12 mx-auto max-w-md" />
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
                Tu operación depende de un servidor que nadie quiere tocar
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                El sistema de ventas, la contabilidad y los archivos viven en un equipo que lleva años encendido. Funciona, hasta que deja de hacerlo. Quedarse igual también tiene costo: equipos obsoletos, fallas de seguridad sin corregir y un sistema que no crece con el negocio.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={120} variant="scale">
              <img
                src={nubeProblema}
                alt="Técnico revisando los servidores y el cableado físico de una oficina"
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
                  src={nubeSolucion}
                  shape={4}
                  alt="Consultor presentando a un equipo el plan de migración a la nube"
                  className="w-full aspect-[4/3] shadow-card-hover"
                />
                <RingLoop color="primary" className="absolute -bottom-2 -right-2 w-24 h-24" />
                <AccentBlob shape={3} className="absolute top-6 right-2 w-8 h-6 opacity-80" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <PillLabel>La solución</PillLabel>
              <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
                Migramos por etapas y nos quedamos administrando
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-9">
                Primero entendemos qué tienes y qué necesita seguir funcionando. Con eso elegimos el proveedor, trasladamos por grupos y dejamos cada entorno con respaldo, monitoreo y límites de gasto. No entregamos una nube y desaparecemos.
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

      <CloudProvidersSection tone="muted" />

      {/* ============ ESTRATEGIAS (6 R) ============ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal className="text-center mb-14 max-w-3xl mx-auto">
            <PillLabel>Estrategia de migración</PillLabel>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
              No todo se migra igual, y no todo se migra
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Revisamos tus sistemas uno por uno y les asignamos una de estas seis
              estrategias, conocidas como las 6 R de la migración.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {MIGRATION_STRATEGIES.map((s, i) => (
              <ScrollReveal key={s.term} delay={(i % 3) * 80}>
                <div className="border-t-2 border-secondary/40 pt-5">
                  <h3 className="flex items-center gap-3 mb-3">
                    <s.icon className="w-6 h-6 text-primary shrink-0" strokeWidth={1.7} />
                    <span className="font-heading font-bold text-lg text-foreground">{s.title}</span>
                    <span translate="no" className="notranslate ml-auto text-xs font-semibold text-secondary">{s.term}</span>
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CloudServicesSection tone="muted" cta={<PrimaryCta label="Agendar diagnóstico" />} />

      {/* ============ MODELOS DE NUBE ============ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal className="text-center mb-10 max-w-3xl mx-auto">
            <PillLabel>Modelos de nube</PillLabel>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
              Pública, híbrida o multi-cloud: elegimos la más simple que resuelva tu caso
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Usar varias nubes no ahorra dinero por sí solo ni asegura una mejor recuperación ante desastres. Cada proveedor adicional es otra consola, otra factura y otro equipo que capacitar.
            </p>
          </ScrollReveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-8 left-[12%] right-[12%] border-t-2 border-dashed border-border"
            />
            <div className="grid md:grid-cols-3 gap-10 md:gap-8">
              {CLOUD_MODELS.map((level, i) => (
                <ScrollReveal key={level.title} delay={i * 90}>
                  <div className="relative text-center">
                    <span className="relative z-10 inline-flex w-16 h-16 rounded-full bg-card border border-border items-center justify-center mb-5 shadow-card">
                      <level.icon className="w-6 h-6 text-primary" strokeWidth={1.7} />
                    </span>
                    <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                      {level.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[260px] mx-auto">
                      {level.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal delay={150} className="text-center mt-12">
            <p className="text-sm md:text-base font-semibold text-foreground max-w-xl mx-auto">
              El diagnóstico define cuál tiene sentido para tu negocio y qué dejaría de tenerlo.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ MIGRAR NO ES LO MISMO QUE ADMINISTRAR ============ */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal className="text-center mb-14 max-w-3xl mx-auto">
            <PillLabel>Administración de la nube</PillLabel>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
              Migrar es un proyecto. Administrar es lo que evita las sorpresas
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              En la nube se paga por lo que se enciende, no por lo que se aprovecha. Sin reglas de gasto, accesos y respaldo, los problemas de la oficina se trasladan a otro lugar y llegan con factura mensual.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-6 items-center">
            <ScrollReveal>
              <div className="rounded-2xl border border-border bg-card p-7 md:p-8 h-full">
                <h3 className="font-heading font-extrabold text-sm uppercase tracking-[0.14em] text-muted-foreground mb-5">
                  Nube sin administrar
                </h3>
                <ul className="space-y-3.5">
                  {UNMANAGED_ITEMS.map((it) => (
                    <li key={it.text} className="flex items-start gap-2.5 text-sm text-foreground/75 leading-relaxed">
                      <it.icon className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" strokeWidth={1.7} />
                      {it.text}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <div className="flex md:flex-col items-center justify-center gap-2 text-muted-foreground">
              <span className="hidden md:block w-px h-16 bg-border" />
              <span className="text-[11px] font-heading font-bold uppercase tracking-[0.18em]">Versus</span>
              <span className="hidden md:block w-px h-16 bg-border" />
            </div>

            <ScrollReveal delay={100}>
              <div className="rounded-2xl p-[1.5px] bg-gradient-to-br from-primary/40 via-border to-secondary/30 h-full">
                <div className="rounded-[calc(1rem-1.5px)] bg-card p-7 md:p-8 h-full">
                  <h3 className="font-heading font-extrabold text-sm uppercase tracking-[0.14em] text-primary mb-5">
                    Nube administrada
                  </h3>
                  <ul className="space-y-3.5">
                    {MANAGED_ITEMS.map((it) => (
                      <li key={it.text} className="flex items-start gap-2.5 text-sm text-foreground/90 leading-relaxed font-medium">
                        <it.icon className="w-4 h-4 text-secondary shrink-0 mt-0.5" strokeWidth={1.8} />
                        {it.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={150} className="text-center mt-12">
            <p className="text-sm md:text-base font-semibold text-foreground max-w-xl mx-auto">
              Si ya estás en la nube, podemos partir directamente por esta etapa.
            </p>
          </ScrollReveal>
        </div>
      </section>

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
              Del servidor en la oficina a una nube bajo control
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
                El resultado es una operación que no depende de un equipo encendido en la oficina
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-7">
                Tu equipo entra a sus sistemas desde donde esté, sabes cuánto gastas y por qué, y una falla deja de ser una emergencia sin plan.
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
              <ServicePhoto src={nubeResultado} alt="Equipo trabajando con sus sistemas en la nube desde distintos dispositivos" shape={2} />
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
                Primero decidimos si conviene migrar. Después, a dónde
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Muchas migraciones fallan por partir con el sistema más crítico, firmar con un proveedor antes de tener estrategia o esperar todos los beneficios al mismo tiempo. Trabajamos en el orden contrario: objetivos del negocio, estrategia, piloto y recién entonces contratos y traslado.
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
              Lo que conviene saber antes de migrar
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
                Si tu servidor fallara mañana, ¿cuánto tardarías en volver a operar?
              </h2>
              <p className="text-brand-foreground/80 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
                Agenda un diagnóstico y revisemos qué tienes hoy, qué conviene llevar a la nube, con qué proveedor y cuánto costaría mantenerlo cada mes.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <PrimaryCta label="Agendar diagnóstico" inverse />
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-foreground/80 bg-brand-foreground/10 border border-brand-foreground/20 px-4 py-2.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  Primero el plan. Después la migración.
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
                  src={nubeCta}
                  shape={4}
                  alt="Consultor y cliente cerrando un acuerdo para migrar a la nube"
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

export default MigracionNubeServiceView;
