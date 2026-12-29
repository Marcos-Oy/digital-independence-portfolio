import {
  CreditCard,
  Filter,
  KeyRound,
  Megaphone,
  Palette,
  PhoneCall,
  Scale,
  ShieldCheck,
  Target,
  Unlink,
  XCircle,
} from "lucide-react";
import PageMeta from "@/views/shared/PageMeta";
import ScrollReveal from "@/views/shared/ScrollReveal";
import LandingHeroImage from "@/views/landing/LandingHeroImage";
import SafeTechLogosCarousel from "@/views/shared/SafeTechLogosCarousel";
import CommercialStrategyServicesSection from "@/views/shared/CommercialStrategyServicesSection";
import LandingHeader from "@/views/landing/LandingHeader";
import LandingFooter from "@/views/landing/LandingFooter";
import LandingCtaButton from "@/views/landing/LandingCtaButton";
import RightClientSection from "@/views/landing/RightClientSection";
import { useLandingController } from "@/controllers/landing/useLandingController";
import { SoftBlob, AccentBlob, LayeredWaveDivider, GlowOrb, SparkleDots } from "@/views/shared/BackgroundBlobs";
import ParticleNetworkBackground from "@/views/shared/ParticleNetworkBackground";
import ScrollContextIcon from "@/views/shared/ScrollContextIcon";
import TypewriterText from "@/views/shared/TypewriterText";
import comHero from "@/assets/services/td-cta.jpg";
import comProblema from "@/assets/services/web-problema-busqueda.jpg";
import comSolucion from "@/assets/services/dt-solucion.jpg";
import comResultado from "@/assets/services/web-resultado-crecimiento.jpg";

/* ------------------------------ content ------------------------------ */

const PAIN_POINTS = [
  "Te preguntan el precio por mensaje, respondes y no vuelves a saber de esa persona.",
  "Pagas por promocionar publicaciones y no sabes si te trajeron algún cliente.",
  "Cuando te preguntan a quién le vendes, la respuesta es «a todos».",
  "Tu logo, tus redes y tu web parecen de tres negocios distintos.",
  "En la llamada de ventas te dicen «está caro» y no sabes qué contestar.",
  "Pierdes ventas porque solo aceptas transferencia o pagarte es complicado.",
];

const PAIN_REFRAME =
  "Si te reconociste en alguna de estas, el problema no es tu producto. Es que nadie te mostró cómo ordenar el camino entre que alguien te conoce y te paga.";

const RIGHT_CLIENT_TEXT =
  "Emprendedores, profesionales independientes y PyMEs que ya tienen algo bueno que ofrecer y necesitan ordenar su nicho, su imagen, su publicidad y su forma de vender.";

const ROOT_CAUSES = [
  { icon: Target, title: "Sin nicho", desc: "El mensaje intenta gustarle a todos y no convence a nadie." },
  { icon: Unlink, title: "Piezas sueltas", desc: "Redes, web, anuncios y ventas funcionan cada uno por su lado." },
  { icon: PhoneCall, title: "Venta improvisada", desc: "No hay guion, seguimiento ni respuesta para las objeciones." },
];

const SOLUTION_CONCEPTS = [
  { icon: Target, title: "Un nicho definido", desc: "Decidimos a quién hablarle antes de gastar en diseño o anuncios." },
  { icon: Palette, title: "Imagen que calza", desc: "Logo, colores y tono coherentes con lo que vendes." },
  { icon: Filter, title: "Un camino de compra", desc: "Contenido, anuncio, landing y CRM conectados entre sí." },
  { icon: PhoneCall, title: "Una venta preparada", desc: "Guion, objeciones y forma de pago listos antes de la llamada." },
];

const METHOD_STEPS = [
  { n: "01", title: "Diagnóstico sin costo", desc: "Vemos qué vendes, cómo llegan tus clientes y dónde se pierden." },
  { n: "02", title: "Nicho e imagen", desc: "Definimos cliente ideal, propuesta de valor, logo, colores y tono." },
  { n: "03", title: "Captación", desc: "Preparamos contenido, landing y cuentas publicitarias con medición." },
  { n: "04", title: "Venta y cobro", desc: "Ordenamos el CRM, practicamos la llamada y elegimos tus medios de pago." },
];

const BENEFITS = [
  { icon: Target, title: "Sabes a quién hablarle", desc: "Tu mensaje deja de ser genérico." },
  { icon: Megaphone, title: "Entiendes tu publicidad", desc: "Ves cuánto gastas y qué te trae." },
  { icon: PhoneCall, title: "Vendes con más calma", desc: "Llegas a la llamada con guion y respuestas." },
  { icon: CreditCard, title: "Cobras sin enredos", desc: "Tu cliente paga como le acomoda." },
];

const TRUST_POINTS = [
  { icon: KeyRound, title: "Todo a tu nombre", desc: "Cuentas publicitarias, CRM y medios de pago quedan bajo tu control." },
  { icon: ShieldCheck, title: "Venta honesta", desc: "Manejar objeciones es aclarar dudas, no presionar." },
  { icon: Scale, title: "Sin promesas infladas", desc: "No garantizamos ventas. Medimos y mejoramos contigo." },
];

const PROMISE_TEXT =
  "Un nicho claro, una imagen coherente, publicidad que sabes leer y una forma de vender y cobrar que puedes repetir.";

/* ------------------------------ view ------------------------------ */

const EstrategiaComercialLandingView = () => {
  useLandingController("Estrategia Comercial Digital | - MOT[IA]RZO - LABS");

  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Estrategia Comercial Digital | - MOT[IA]RZO - LABS"
        description="Definimos tu nicho, ordenamos tu imagen y tu publicidad, y te preparamos para vender y cobrar. Asesoría comercial digital. Diagnóstico sin costo."
        path="/landing/servicio/estrategia-comercial"
        noindex
      />
      <LandingHeader />

      {/* ============ HOOK ============ */}
      <section className="relative gradient-hero pt-16 pb-14 md:pt-20 md:pb-20 overflow-hidden">
        <ParticleNetworkBackground className="absolute inset-0 w-full h-full" density={50} />
        <ScrollContextIcon
          icon={Target}
          mode="rotate"
          className="absolute -right-8 top-1/2 -translate-y-1/2 w-56 h-56 md:w-80 md:h-80 text-primary/[0.14]"
        />
        <AccentBlob shape={4} color="secondary" className="absolute w-10 h-8 top-[16%] left-[8%] opacity-80 animate-float-slow" />
        <div className="relative container mx-auto px-4 max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary mb-4">
            <TypewriterText text="Estrategia Comercial Digital, - MOT[IA]RZO - LABS" speed={30} />
          </p>
          <h1 className="font-heading font-extrabold text-3xl md:text-5xl text-foreground leading-tight tracking-tight mb-5 max-w-3xl mx-auto">
            Deja de responder precios y empieza a cerrar ventas.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Definimos tu nicho, ordenamos tu imagen y tu publicidad, y te preparamos para la llamada de ventas y las objeciones.
          </p>
        </div>

        <ScrollReveal className="container mx-auto px-4 max-w-3xl mt-12" variant="scale">
          <LandingHeroImage
            src={comHero}
            alt="Consultor revisando en una tablet la estrategia comercial junto a una emprendedora"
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
                Cada pieza se hizo por separado, y nadie las conectó
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                El logo lo hizo un conocido, la página otra persona y las redes las llevas tú cuando alcanza el tiempo. Cada cosa resolvió algo en su momento, pero nadie definió a quién le hablan ni qué debe pasar después. Así, el anuncio trae gente que no es tu cliente, y quien sí lo es no encuentra una razón clara para elegirte.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={120} variant="scale">
              <img
                src={comProblema}
                alt="Dueño de negocio preocupado mirando los resultados en su notebook"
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
                src={comSolucion}
                alt="Consultor ordenando con un equipo las etapas de su estrategia comercial en una pizarra"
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
                Ordenamos el recorrido completo, desde el nicho hasta el pago
              </h2>
              <p className="text-foreground/90 leading-relaxed mb-8">
                Trabajamos contigo, en tu negocio real. El nicho define la imagen, la imagen y el mensaje definen el contenido, y todo termina en una conversación de venta para la que estás listo.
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

      <CommercialStrategyServicesSection tone="muted" cta={<LandingCtaButton />} />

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
              Un mensaje claro, clientes que calzan y ventas con seguimiento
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
                src={comResultado}
                alt="Emprendedora revisando el crecimiento de su negocio en un notebook"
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
                  <Target className="w-5 h-5 text-secondary" />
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
                De las últimas diez personas que te preguntaron, ¿cuántas compraron?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto text-sm">
                Cuéntanos qué vendes y cómo. Te decimos, sin compromiso, qué conviene ordenar primero.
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

export default EstrategiaComercialLandingView;
