import {
  FolderCheck,
  KeyRound,
  Laptop,
  Mail,
  Scale,
  ShieldCheck,
  Shuffle,
  Wallet,
  XCircle,
} from "lucide-react";
import PageMeta from "@/views/shared/PageMeta";
import ScrollReveal from "@/views/shared/ScrollReveal";
import LandingHeroImage from "@/views/landing/LandingHeroImage";
import SafeTechLogosCarousel from "@/views/shared/SafeTechLogosCarousel";
import WorkEcosystemsSection from "@/views/shared/WorkEcosystemsSection";
import LandingHeader from "@/views/landing/LandingHeader";
import LandingFooter from "@/views/landing/LandingFooter";
import LandingCtaButton from "@/views/landing/LandingCtaButton";
import RightClientSection from "@/views/landing/RightClientSection";
import { useLandingController } from "@/controllers/landing/useLandingController";
import { SoftBlob, AccentBlob, LayeredWaveDivider, GlowOrb, SparkleDots } from "@/views/shared/BackgroundBlobs";
import ParticleNetworkBackground from "@/views/shared/ParticleNetworkBackground";
import ScrollContextIcon from "@/views/shared/ScrollContextIcon";
import TypewriterText from "@/views/shared/TypewriterText";
import ecoHero from "@/assets/services/ia-cta.jpg";
import ecoProblema from "@/assets/services/dt-problema.jpg";
import ecoSolucion from "@/assets/services/td-solucion.jpg";
import ecoResultado from "@/assets/services/arq-resultado.jpg";

/* ------------------------------ content ------------------------------ */

const PAIN_POINTS = [
  "Le escribes a tus clientes desde un correo gratuito, y se nota.",
  "Pagas licencias de Google y de Microsoft, y no sabes cuál se usa.",
  "Nadie encuentra la última versión de un archivo.",
  "Alguien se fue de la empresa y todavía tiene acceso a sus correos.",
  "Compraste un computador y el programa que necesitabas no funciona en él.",
  "Quieres cambiarte, pero te da miedo perder los correos.",
];

const PAIN_REFRAME =
  "Si te reconociste en alguna de estas, no elegiste mal. Lo más probable es que nadie haya elegido: las herramientas se fueron sumando solas.";

const RIGHT_CLIENT_TEXT =
  "Emprendedores, PyMEs y empresas que necesitan decidir entre Google y Microsoft, ordenar sus correos o comprar los computadores correctos para su equipo.";

const ROOT_CAUSES = [
  { icon: Shuffle, title: "Sin una decisión", desc: "Cada persona usa la herramienta que ya conocía." },
  { icon: Wallet, title: "Solo se mira el precio", desc: "Se compara la licencia y se olvida el resto del costo." },
  { icon: Laptop, title: "Equipos al azar", desc: "Se compra el computador antes de saber qué debe hacer." },
];

const SOLUTION_CONCEPTS = [
  { icon: Scale, title: "Comparación neutral", desc: "Miramos los dos ecosistemas con los mismos criterios." },
  { icon: Wallet, title: "Costo completo", desc: "Licencias, migración, capacitación y equipos." },
  { icon: Mail, title: "Correo bien hecho", desc: "Con tu dominio, protegido y bajo tu control." },
  { icon: Laptop, title: "Equipo por puesto", desc: "Windows, MacBook o Chromebook según la tarea." },
];

const METHOD_STEPS = [
  { n: "01", title: "Diagnóstico sin costo", desc: "Vemos qué correos, programas y equipos usas hoy." },
  { n: "02", title: "Comparación y costos", desc: "Contrastamos Google y Microsoft con tu operación y tu presupuesto." },
  { n: "03", title: "Recomendación", desc: "Te entregamos qué ecosistema, qué plan y qué equipo por puesto." },
  { n: "04", title: "Cambio ordenado", desc: "Planificamos el traslado por etapas y acompañamos a tu equipo." },
];

const BENEFITS = [
  { icon: Mail, title: "Correos profesionales", desc: "Con tu dominio y protegidos." },
  { icon: Wallet, title: "Gasto claro", desc: "Pagas lo que cada persona usa." },
  { icon: FolderCheck, title: "Todo en un lugar", desc: "Archivos ordenados y con permisos." },
  { icon: Laptop, title: "Equipos que sirven", desc: "Cada puesto con lo que necesita." },
];

const TRUST_POINTS = [
  { icon: Scale, title: "Sin favoritos", desc: "Recomendamos lo que calza contigo, no una marca." },
  { icon: KeyRound, title: "Cuentas a tu nombre", desc: "Dominio, administración y datos bajo tu control." },
  { icon: ShieldCheck, title: "Cambiar solo si conviene", desc: "Si lo que tienes funciona, te lo diremos." },
];

const PROMISE_TEXT =
  "Un ecosistema elegido con razones, correos con tu dominio, costos claros y el computador correcto para cada puesto.";

/* ------------------------------ view ------------------------------ */

const EcosistemasTrabajoLandingView = () => {
  useLandingController("Ecosistemas de Trabajo | - MOT[IA]RZO - LABS");

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Ecosistemas de Trabajo | - MOT[IA]RZO - LABS"
        description="Comparamos Google Workspace y Microsoft 365 según tu operación y tus costos: correos, archivos y equipos. Diagnóstico sin costo."
        path="/landing/servicio/ecosistemas-de-trabajo"
        noindex
      />
      <LandingHeader />

      {/* ============ HOOK ============ */}
      <section className="relative gradient-hero pt-16 pb-14 md:pt-20 md:pb-20 overflow-hidden">
        <ParticleNetworkBackground className="absolute inset-0 w-full h-full" density={50} />
        <ScrollContextIcon
          icon={Laptop}
          mode="rotate"
          className="absolute -right-8 top-1/2 -translate-y-1/2 w-56 h-56 md:w-80 md:h-80 text-primary/[0.14]"
        />
        <AccentBlob shape={4} color="secondary" className="absolute w-10 h-8 top-[16%] left-[8%] opacity-80 animate-float-slow" />
        <div className="relative container mx-auto px-4 max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary mb-4">
            <TypewriterText text="Ecosistemas de Trabajo, - MOT[IA]RZO - LABS" speed={30} />
          </p>
          <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-foreground leading-tight tracking-tight mb-5 max-w-3xl mx-auto">
            ¿Google o Microsoft? Elige bien antes de pagar.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Comparamos los dos ecosistemas según tu operación y tus costos, y te decimos si tu equipo necesita Windows, MacBook o Chromebook.
          </p>
        </div>

        <ScrollReveal className="container mx-auto px-4 max-w-3xl mt-12" variant="scale">
          <LandingHeroImage
            src={ecoHero}
            alt="Dos personas comparando sus notebooks de trabajo en una oficina luminosa"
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
                Las herramientas llegaron solas, y nadie eligió
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                Alguien abrió un Gmail, otra persona compró Office y los archivos quedaron repartidos. Cada decisión resolvió algo en su momento, pero nadie miró el conjunto. Así terminas pagando de más, buscando archivos y sin saber quién controla las cuentas.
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
                src={ecoSolucion}
                alt="Consultor comparando alternativas de trabajo digital con un cliente frente a un notebook"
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
                Una recomendación con razones, no por costumbre
              </h2>
              <p className="text-foreground/90 leading-relaxed mb-8">
                Revisamos cómo trabaja tu equipo, qué programas usa y cuánto gastas. Con eso te decimos qué ecosistema te conviene y cómo cambiarte sin perder información.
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
                Cuatro etapas, sin letra chica. No necesitas hacerlo todo de una vez.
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

      <WorkEcosystemsSection cta={<LandingCtaButton />} />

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
              Correos ordenados, costos claros y equipos que sirven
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
                src={ecoResultado}
                alt="Equipo trabajando en conjunto con sus herramientas digitales en una oficina luminosa"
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
                  <Laptop className="w-5 h-5 text-secondary" />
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
                ¿Sabes cuánto pagas por persona y qué usa de verdad?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">
                Cuéntanos cómo trabaja tu equipo. Te decimos, sin compromiso, qué ecosistema te conviene.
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

export default EcosistemasTrabajoLandingView;
