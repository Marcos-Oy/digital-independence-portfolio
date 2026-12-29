import {
  Activity,
  ClipboardCheck,
  Cloud,
  DatabaseBackup,
  DoorOpen,
  KeyRound,
  PiggyBank,
  Scale,
  ServerCrash,
  SlidersHorizontal,
  TrendingUp,
  Undo2,
  Waves,
  XCircle,
} from "lucide-react";
import PageMeta from "@/views/shared/PageMeta";
import ScrollReveal from "@/views/shared/ScrollReveal";
import LandingHeroImage from "@/views/landing/LandingHeroImage";
import SafeTechLogosCarousel from "@/views/shared/SafeTechLogosCarousel";
import CloudProvidersSection from "@/views/shared/CloudProvidersSection";
import CloudServicesSection from "@/views/shared/CloudServicesSection";
import LandingHeader from "@/views/landing/LandingHeader";
import LandingFooter from "@/views/landing/LandingFooter";
import LandingCtaButton from "@/views/landing/LandingCtaButton";
import RightClientSection from "@/views/landing/RightClientSection";
import { useLandingController } from "@/controllers/landing/useLandingController";
import { SoftBlob, AccentBlob, LayeredWaveDivider, GlowOrb, SparkleDots } from "@/views/shared/BackgroundBlobs";
import ParticleNetworkBackground from "@/views/shared/ParticleNetworkBackground";
import ScrollContextIcon from "@/views/shared/ScrollContextIcon";
import TypewriterText from "@/views/shared/TypewriterText";
import nubeHero from "@/assets/services/arq-hero.jpg";
import nubeProblema from "@/assets/services/arq-solucion.jpg";
import nubeSolucion from "@/assets/services/int-hero.jpg";
import nubeResultado from "@/assets/services/td-resultado.jpg";

/* ------------------------------ content ------------------------------ */

const PAIN_POINTS = [
  "Tu sistema principal corre en un servidor de la oficina que nadie se atreve a reiniciar.",
  "Te cotizaron renovar equipos y no sabes si tiene sentido volver a comprar servidores.",
  "Tienes respaldos, pero nunca has probado restaurarlos.",
  "Tu equipo necesita trabajar a distancia y el sistema solo funciona bien en la oficina.",
  "Ya pagas Azure, Google Cloud, Oracle Cloud o AWS y nadie sabe explicar por qué sube la factura.",
  "Quien configuró tu nube ya no está, y no tienes claro quién conserva acceso.",
];

const PAIN_REFRAME =
  "Si te reconociste en alguna de estas, el problema no es la nube ni tu servidor. Es que falta un plan para moverte y alguien que se haga cargo después.";

const RIGHT_CLIENT_TEXT =
  "PyMEs, empresas y organismos públicos con servidores propios que quieren migrar de forma ordenada, o que ya están en la nube y necesitan controlar costos, accesos y respaldos.";

const ROOT_CAUSES = [
  { icon: ServerCrash, title: "Un solo punto de falla", desc: "Todo depende de un equipo físico, un enchufe y una conexión." },
  { icon: DatabaseBackup, title: "Respaldo sin probar", desc: "Hay copias, pero no un tiempo de recuperación conocido." },
  { icon: TrendingUp, title: "Gasto sin dueño", desc: "Nadie revisa qué está encendido ni si todavía se necesita." },
];

const SOLUTION_CONCEPTS = [
  { icon: ClipboardCheck, title: "Plan antes que traslado", desc: "Definimos qué se mueve, qué se queda y qué se retira, con costo estimado." },
  { icon: Waves, title: "Migración por oleadas", desc: "Partimos por cargas de bajo riesgo. Los sistemas críticos van después." },
  { icon: Undo2, title: "Siempre con reversa", desc: "Cada traslado tiene pruebas previas y un camino de vuelta definido." },
  { icon: Activity, title: "Administración mensual", desc: "Monitoreamos, respaldamos y ajustamos costos una vez en la nube." },
];

const METHOD_STEPS = [
  { n: "01", title: "Diagnóstico sin costo", desc: "Conversamos sobre tus servidores, aplicaciones y datos, y vemos si migrar tiene sentido." },
  { n: "02", title: "Estrategia y costos", desc: "Comparamos proveedores, definimos qué hacer con cada sistema y estimamos el gasto mensual." },
  { n: "03", title: "Migración por oleadas", desc: "Preparamos una base segura, hacemos un piloto y trasladamos el resto por grupos." },
  { n: "04", title: "Administración mensual", desc: "Monitoreo, respaldos, accesos y optimización de costos, con un informe cada mes." },
];

const BENEFITS = [
  { icon: Cloud, title: "Trabajas desde donde estés", desc: "Tus sistemas dejan de depender de un equipo encendido en la oficina." },
  { icon: PiggyBank, title: "Sabes cuánto gastas", desc: "Presupuesto, alertas y revisión mensual, sin sorpresas a fin de mes." },
  { icon: DatabaseBackup, title: "Te recuperas con un plan", desc: "Respaldos automáticos y restauraciones probadas." },
  { icon: SlidersHorizontal, title: "Creces sin comprar equipos", desc: "La capacidad sube o baja según lo que necesita tu negocio." },
];

const TRUST_POINTS = [
  { icon: Scale, title: "Independientes", desc: "Recomendamos el proveedor que calza con tu caso, incluso si la respuesta es no migrar." },
  { icon: KeyRound, title: "Cuentas a tu nombre", desc: "Los accesos y el contrato con el proveedor son de tu empresa." },
  { icon: DoorOpen, title: "Salida definida", desc: "Queda documentado cómo cambiar de proveedor si algún día lo necesitas." },
];

const PROMISE_TEXT =
  "Tus sistemas en la nube que te conviene, migrados por etapas y administrados cada mes, con costos visibles, accesos ordenados y respaldos probados.";

/* ------------------------------ view ------------------------------ */

const MigracionNubeLandingView = () => {
  useLandingController("Migración y Administración de la Nube | - MOT[IA]RZO - LABS");

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Migración y Administración de la Nube | - MOT[IA]RZO - LABS"
        description="Migramos tus servidores y sistemas a Azure, Google Cloud, Oracle Cloud o AWS, y administramos costos, accesos y respaldos cada mes. Diagnóstico sin costo."
        path="/landing/servicio/migracion-administracion-nube"
        noindex
      />
      <LandingHeader />

      {/* ============ HOOK ============ */}
      <section className="relative gradient-hero pt-16 pb-14 md:pt-20 md:pb-20 overflow-hidden">
        <ParticleNetworkBackground className="absolute inset-0 w-full h-full" density={50} />
        <ScrollContextIcon
          icon={Cloud}
          mode="rotate"
          className="absolute -right-8 top-1/2 -translate-y-1/2 w-56 h-56 md:w-80 md:h-80 text-primary/[0.14]"
        />
        <AccentBlob shape={4} color="secondary" className="absolute w-10 h-8 top-[16%] left-[8%] opacity-80 animate-float-slow" />
        <div className="relative container mx-auto px-4 max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary mb-4">
            <TypewriterText text="Migración y Administración de la Nube, - MOT[IA]RZO - LABS" speed={30} />
          </p>
          <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-foreground leading-tight tracking-tight mb-5 max-w-3xl mx-auto">
            Deja de depender del servidor de la oficina. Llévalo a la nube con un plan.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Migramos tus sistemas a Azure, Google Cloud, Oracle Cloud o AWS por etapas, y después administramos costos, accesos y respaldos.
          </p>
        </div>

        <ScrollReveal className="container mx-auto px-4 max-w-3xl mt-12" variant="scale">
          <LandingHeroImage
            src={nubeHero}
            alt="Consultor explicando en una pizarra una arquitectura de nube con servidores, bases de datos y dispositivos"
          />
        </ScrollReveal>

        <div className="relative container mx-auto px-4 text-center mt-8">
          <LandingCtaButton />
          <p className="text-xs text-muted-foreground mt-4">Diagnóstico sin costo · Sin compromiso</p>
        </div>
      </section>

      {/* Tecnologías */}
      <SafeTechLogosCarousel />

      {/* ============ DOLOR ============ */}
      <section className="relative py-16 md:py-24 bg-background overflow-hidden">
        <SoftBlob shape={2} color="primary" className="w-72 h-96 -top-16 -right-24" />
        <div className="relative container mx-auto px-4 max-w-4xl">
          <ScrollReveal className="text-center mb-10">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-3 leading-tight">
              ¿Alguna de estas señales te resulta familiar?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Antes de agendar, revisa si tu negocio hoy vive alguna de estas situaciones.
            </p>
          </ScrollReveal>

          <div className="space-y-4 max-w-2xl mx-auto">
            {PAIN_POINTS.map((p) => (
              <div key={p} className="flex items-start gap-3">
                <XCircle className="w-4 h-4 text-destructive/70 mt-0.5 shrink-0" />
                <p className="text-sm text-foreground/90 leading-relaxed">{p}</p>
              </div>
            ))}
          </div>

          <ScrollReveal className="max-w-2xl mx-auto text-center mt-12">
            <p className="text-foreground/90 leading-relaxed mb-8">{PAIN_REFRAME}</p>
            <LandingCtaButton />
          </ScrollReveal>
        </div>
      </section>

      <RightClientSection text={RIGHT_CLIENT_TEXT} />

      {/* ============ PROBLEMA ============ */}
      <section className="relative py-16 md:py-24 bg-background overflow-hidden">
        <SoftBlob shape={5} className="w-64 h-64 -bottom-16 -left-20" />
        <div className="relative container mx-auto px-4 max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary mb-3">
                Por qué pasa esto
              </p>
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
                El servidor se instaló para partir, y el negocio creció encima
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                Nadie planifica depender de un solo equipo. Se compró un servidor, se instaló el sistema de ventas, luego la contabilidad y los archivos compartidos. Cada decisión tuvo sentido, pero nadie definió qué pasaría si ese equipo falla. Y cuando se da el salto a la nube sin plan, el desorden se muda completo: mismos accesos, mismos respaldos sin probar y ahora una factura mensual difícil de explicar.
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

          <div className="grid sm:grid-cols-3 gap-8">
            {ROOT_CAUSES.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 90}>
                <div className="text-center">
                  <span className="inline-flex w-14 h-14 rounded-2xl bg-primary/8 border border-primary/15 items-center justify-center mb-4 mx-auto">
                    <c.icon className="w-6 h-6 text-primary" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-heading font-bold text-sm md:text-base text-foreground mb-1.5">
                    {c.title}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-[240px] mx-auto">
                    {c.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <LayeredWaveDivider seed={1} className="absolute bottom-0 left-0 w-full h-20 md:h-28" />
      </section>

      {/* ============ SOLUCIÓN - qué hacemos y qué cubre ============ */}
      <section id="que-hacemos" className="relative py-16 md:py-24 bg-muted/50 overflow-hidden scroll-mt-20">
        <SoftBlob shape={6} color="secondary" className="w-72 h-64 -top-14 -right-20" />
        <AccentBlob shape={1} className="hidden md:block w-9 h-12 bottom-12 left-[6%] opacity-70" />
        <div className="relative container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <ScrollReveal variant="scale" className="order-last lg:order-first">
              <img
                src={nubeSolucion}
                alt="Consultor presentando a un equipo el plan de migración a la nube"
                width={1280}
                height={960}
                loading="lazy"
                className="w-full rounded-3xl border border-border object-cover shadow-card"
              />
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary mb-3">
                Qué hacemos
              </p>
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
                Migramos por etapas y nos quedamos administrando
              </h2>
              <p className="text-foreground/90 leading-relaxed mb-8">
                Revisamos qué tienes, elegimos el proveedor que calza con tu caso y trasladamos por grupos, partiendo por lo menos riesgoso. Una vez en la nube, seguimos a cargo del monitoreo, los respaldos y el control del gasto.
              </p>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
                {SOLUTION_CONCEPTS.map((c) => (
                  <div key={c.title} className="flex gap-3">
                    <span className="inline-flex w-9 h-9 rounded-lg bg-primary/8 border border-primary/15 items-center justify-center shrink-0">
                      <c.icon className="w-4 h-4 text-primary" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="font-heading font-bold text-sm text-foreground mb-0.5">
                        {c.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal className="text-center mb-12">
              <h3 className="font-heading font-extrabold text-xl md:text-2xl text-foreground mb-3 leading-tight">
                Cómo lo hacemos
              </h3>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Cuatro etapas, sin letra chica. No necesitas migrarlo todo de una vez.
              </p>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
              {METHOD_STEPS.map((step) => (
                <ScrollReveal key={step.n} variant="scale" className="h-full">
                  <div className="bg-card p-7 h-full">
                    <span className="font-heading font-extrabold text-3xl text-border leading-none block mb-4 select-none">
                      {step.n}
                    </span>
                    <h4 className="font-heading font-bold text-base text-foreground mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="text-center mt-14">
            <LandingCtaButton />
          </div>
        </div>
        <LayeredWaveDivider seed={2} className="absolute bottom-0 left-0 w-full h-20 md:h-28" />
      </section>

      <CloudProvidersSection tone="background" />
      <CloudServicesSection tone="muted" cta={<LandingCtaButton />} />

      {/* ============ SATISFACCIÓN ============ */}
      <section className="relative py-16 md:py-24 bg-background overflow-hidden">
        <SparkleDots color="secondary" className="absolute w-48 h-48 top-[8%] right-[8%] text-secondary" />
        <GlowOrb color="primary" className="absolute w-9 h-9 md:w-11 md:h-11 bottom-[12%] left-[8%]" />
        <div className="relative container mx-auto px-4 max-w-6xl">
          <ScrollReveal className="text-center mb-14 max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary mb-3">
              Así se ve tu negocio después
            </p>
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground leading-tight">
              Sistemas disponibles, gasto a la vista y respaldos que funcionan
            </h2>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <ScrollReveal>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
                {BENEFITS.map((b) => (
                  <div key={b.title}>
                    <span className="inline-flex w-11 h-11 rounded-xl bg-secondary/10 border border-secondary/20 items-center justify-center mb-3">
                      <b.icon className="w-5 h-5 text-secondary" strokeWidth={1.7} />
                    </span>
                    <h3 className="font-heading font-bold text-sm md:text-base text-foreground mb-1">
                      {b.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120} variant="scale">
              <img
                src={nubeResultado}
                alt="Equipo trabajando con sus sistemas en la nube desde distintos dispositivos"
                width={1280}
                height={960}
                loading="lazy"
                className="w-full rounded-3xl border border-border object-cover shadow-card"
              />
            </ScrollReveal>
          </div>

          <ScrollReveal variant="scale">
            <div className="p-[1.5px] rounded-2xl bg-gradient-to-br from-primary/30 via-border to-secondary/20 max-w-3xl mx-auto mb-14">
              <div className="bg-card rounded-[calc(1rem-1.5px)] px-8 py-12 md:px-14 md:py-16 text-center">
                <span className="inline-flex w-12 h-12 rounded-full bg-secondary/10 items-center justify-center mb-5">
                  <Cloud className="w-5 h-5 text-secondary" />
                </span>
                <p className="font-heading font-bold text-xl md:text-2xl text-foreground leading-snug">
                  {PROMISE_TEXT}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {TRUST_POINTS.map((t, i) => (
              <ScrollReveal key={t.title} delay={i * 90}>
                <div className="text-center">
                  <span className="inline-flex w-12 h-12 rounded-xl bg-primary/8 border border-primary/15 items-center justify-center mb-4 mx-auto">
                    <t.icon className="w-5 h-5 text-primary" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-heading font-bold text-sm text-foreground mb-1.5">{t.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[220px] mx-auto">
                    {t.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <LayeredWaveDivider seed={3} className="absolute bottom-0 left-0 w-full h-20 md:h-28" />
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="relative py-16 md:py-24 bg-muted overflow-hidden">
        <SoftBlob shape={1} color="primary" className="w-72 h-56 -top-16 -right-16" />
        <SoftBlob shape={4} color="secondary" className="w-64 h-72 -bottom-20 -left-20" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto p-[1.5px] rounded-2xl bg-gradient-to-br from-primary/30 via-border to-secondary/20">
            <div className="bg-card rounded-[calc(1rem-1.5px)] px-8 py-12 md:px-14 md:py-16 text-center">
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
                Si tu servidor fallara mañana, ¿cuánto tardarías en volver a operar?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">
                Cuéntanos qué sistemas usas. Te decimos, sin compromiso, qué conviene llevar a la nube y qué no.
              </p>
              <LandingCtaButton />
            </div>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
};

export default MigracionNubeLandingView;
