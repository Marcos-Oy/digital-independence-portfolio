import { XCircle } from "lucide-react";
import ScrollReveal from "@/views/shared/ScrollReveal";
import LandingHeroImage from "@/views/landing/LandingHeroImage";
import heroImage from "@/assets/services/td-hero.jpg";
import SafeTechLogosCarousel from "@/views/shared/SafeTechLogosCarousel";
import LandingHeader from "@/views/landing/LandingHeader";
import LandingFooter from "@/views/landing/LandingFooter";
import LandingCtaButton from "@/views/landing/LandingCtaButton";
import RightClientSection from "@/views/landing/RightClientSection";
import ServiceAccordionList from "@/views/landing/ServiceAccordionList";
import { AREAS, SERVICES } from "@/models/services";
import {
  PAIN_POINTS,
  PAIN_REFRAME,
  GENERAL_RIGHT_CLIENT,
  METHOD_STEPS,
  BENEFITS,
} from "@/models/generalLandingContent";
import { useLandingController } from "@/controllers/landing/useLandingController";
import { SoftBlob, AccentBlob, LayeredWaveDivider, GlowOrb, SparkleDots } from "@/views/shared/BackgroundBlobs";
import ParticleNetworkBackground from "@/views/shared/ParticleNetworkBackground";
import TypewriterText from "@/views/shared/TypewriterText";
import PageMeta from "@/views/shared/PageMeta";

const GeneralLandingView = () => {
  useLandingController("- MOT[IA]RZO - LABS | Diagnóstico gratuito");

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Diagnóstico tecnológico gratuito | - MOT[IA]RZO - LABS"
        description="Agenda un diagnóstico gratuito con - MOT[IA]RZO - LABS: arquitectura TI, ciberseguridad, automatización e inteligencia artificial para tu empresa en Chile."
        path="/landing/general"
      />

      <LandingHeader />

      {/* Hero */}
      <section className="relative gradient-hero pt-16 pb-14 md:pt-20 md:pb-20 overflow-hidden">
        <ParticleNetworkBackground className="absolute inset-0 w-full h-full" density={50} />
        <AccentBlob shape={2} color="secondary" className="absolute w-12 h-9 top-[14%] right-[10%] opacity-80 animate-float-slow" />
        <AccentBlob shape={5} className="absolute w-7 h-10 bottom-[16%] left-[8%] opacity-70 animate-float" />
        <div className="relative container mx-auto px-4 max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary mb-4">
            <TypewriterText text="Plan 360, - MOT[IA]RZO - LABS" speed={30} />
          </p>
          <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-foreground leading-tight tracking-tight mb-5 max-w-3xl mx-auto">
            Ordena tu tecnología, protege tu negocio y hazlo crecer
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Diagnóstico, arquitectura TI, ciberseguridad, automatización e IA para PyMEs, empresas y
            organismos públicos en Chile.
          </p>
        </div>

        <ScrollReveal className="container mx-auto px-4 max-w-3xl mt-12" variant="scale">
          <LandingHeroImage
            src={heroImage}
            alt="Equipo colaborando en la mejora tecnológica de su empresa en una oficina luminosa"
          />
        </ScrollReveal>

        <div className="relative container mx-auto px-4 text-center mt-8">
          <LandingCtaButton />
        </div>
      </section>

      {/* Tecnologías */}
      <SafeTechLogosCarousel />

      {/* Dolor / Problema */}
      <section className="relative py-16 md:py-24 bg-background overflow-hidden">
        <SoftBlob shape={3} color="primary" className="w-72 h-96 -top-16 -right-24" />
        <div className="relative container mx-auto px-4 max-w-4xl">
          <ScrollReveal className="text-center mb-10">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-3 leading-tight">
              ¿Alguna de estas señales te resulta familiar?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Antes de agendar, revisa si tu negocio hoy vive alguna de estas situaciones.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-4">
            {PAIN_POINTS.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <XCircle className="w-4 h-4 text-destructive/70 mt-0.5 shrink-0" />
                <p className="text-sm text-foreground/90 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          <ScrollReveal className="max-w-2xl mx-auto text-center mt-12">
            <p className="text-foreground/90 leading-relaxed mb-8">{PAIN_REFRAME}</p>
            <LandingCtaButton />
          </ScrollReveal>
        </div>
      </section>

      <RightClientSection text={GENERAL_RIGHT_CLIENT} />

      {/* Todo lo que podemos ordenar contigo */}
      <section className="relative py-16 md:py-24 bg-muted/50 overflow-hidden">
        <SoftBlob shape={5} color="secondary" className="w-64 h-64 -bottom-20 -left-20" />
        <AccentBlob shape={4} className="hidden md:block w-9 h-12 top-12 right-[10%] opacity-70" />
        <div className="relative container mx-auto px-4 max-w-4xl">
          <ScrollReveal className="text-center mb-12" variant="up">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground leading-tight">
              Todo lo que podemos ordenar contigo
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="up">
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {AREAS.map((area) => (
                <div key={area.id} className="bg-card border border-border rounded-xl p-5 h-full">
                  <area.icon className="w-5 h-5 text-primary mb-3" />
                  <p className="font-heading font-bold text-sm text-foreground mb-1.5 leading-snug">
                    {area.label}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{area.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="text-center mt-12">
            <LandingCtaButton />
          </div>
        </div>
        <LayeredWaveDivider seed={1} className="absolute bottom-0 left-0 w-full h-20 md:h-28" />
      </section>

      {/* Detalle por servicio */}
      <section className="relative py-16 md:py-24 bg-background overflow-hidden">
        <SoftBlob shape={6} className="w-80 h-64 -top-10 -right-28" />
        <div className="relative container mx-auto px-4 max-w-4xl">
          <ScrollReveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
              Qué hacemos exactamente en cada servicio
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              14 soluciones agrupadas en 6 áreas. Abre la que te interesa: el problema que resuelve, qué
              hacemos y qué obtienes.
            </p>
          </ScrollReveal>

          <div className="space-y-10">
            {AREAS.map((area) => (
              <ScrollReveal key={area.id} variant="up">
                <div className="flex items-center gap-2.5 mb-3">
                  <area.icon className="w-4 h-4 text-primary shrink-0" />
                  <h3 className="font-heading font-bold text-sm text-foreground uppercase tracking-wide">
                    {area.label}
                  </h3>
                </div>
                <ServiceAccordionList services={SERVICES.filter((s) => s.area === area.id)} />
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <LandingCtaButton />
          </div>
        </div>
      </section>

      {/* El Método */}
      <section className="relative py-16 md:py-24 bg-background overflow-hidden">
        <SoftBlob shape={2} color="secondary" className="w-72 h-80 -bottom-16 -left-24" />
        <div className="relative container mx-auto px-4 max-w-5xl">
          <ScrollReveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
              El método: Plan 360
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Cuatro pasos, sin letra chica. No necesitas contratarlo todo de una vez: empezamos por lo
              que resuelve tu situación más urgente.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
            {METHOD_STEPS.map((step) => (
              <ScrollReveal key={step.n} variant="scale" className="h-full">
                <div className="bg-card p-7 h-full">
                  <span className="font-heading font-extrabold text-3xl text-border leading-none block mb-4 select-none">
                    {step.n}
                  </span>
                  <h3 className="font-heading font-bold text-base text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <LandingCtaButton />
          </div>
        </div>
        <LayeredWaveDivider seed={3} className="absolute bottom-0 left-0 w-full h-20 md:h-28" />
      </section>

      {/* Satisfacción / Beneficios */}
      <section className="relative py-16 md:py-24 bg-muted/50 overflow-hidden">
        <SparkleDots color="secondary" className="absolute w-48 h-48 top-[6%] right-[6%] text-secondary" />
        <GlowOrb color="primary" className="absolute w-9 h-9 md:w-11 md:h-11 bottom-[10%] left-[8%]" />
        <div className="relative container mx-auto px-4 max-w-5xl">
          <ScrollReveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
              Así se ve tu negocio después
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              El mismo negocio, con la tecnología resuelta.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => {
              const Icon = b.icon;
              return (
                <ScrollReveal key={b.title} delay={i * 60} variant="scale">
                  <div className="bg-card border border-border rounded-xl p-6 h-full">
                    <span className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-secondary" />
                    </span>
                    <h3 className="font-heading font-bold text-base text-foreground mb-2 leading-snug">
                      {b.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
        <LayeredWaveDivider seed={2} className="absolute bottom-0 left-0 w-full h-20 md:h-28" />
      </section>

      {/* CTA final */}
      <section className="relative py-16 md:py-24 bg-muted overflow-hidden">
        <SoftBlob shape={4} color="primary" className="w-72 h-56 -top-16 -right-16" />
        <SoftBlob shape={1} color="secondary" className="w-64 h-72 -bottom-20 -left-20" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto p-[1.5px] rounded-2xl bg-gradient-to-br from-primary/30 via-border to-secondary/20">
            <div className="bg-card rounded-[calc(1rem-1.5px)] px-8 py-12 md:px-14 md:py-16 text-center">
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-foreground mb-4 leading-tight">
                ¿Conversamos sobre tu negocio?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">
                Agenda un diagnóstico sin costo y encuentra el punto de partida ideal para tu caso.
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

export default GeneralLandingView;
