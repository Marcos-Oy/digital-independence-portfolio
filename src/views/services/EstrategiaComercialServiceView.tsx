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
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CreditCard,
  FileSearch,
  Filter,
  KeyRound,
  Landmark,
  LucideIcon,
  Megaphone,
  MessageCircle,
  Palette,
  PhoneCall,
  RefreshCw,
  Repeat,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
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
import BrandIdentityGuide from "@/views/shared/BrandIdentityGuide";
import CommercialStrategyServicesSection from "@/views/shared/CommercialStrategyServicesSection";
import comHero from "@/assets/services/td-cta.jpg";
import comProblema from "@/assets/services/web-problema-busqueda.jpg";
import comSolucion from "@/assets/services/dt-solucion.jpg";
import comResultado from "@/assets/services/web-resultado-crecimiento.jpg";
import comCta from "@/assets/services/costos-solucion.jpg";

/* ------------------------------ content ------------------------------ */

const PROBLEMS = [
  { num: "01", title: "Le vendes a todo el mundo", desc: "Sin un nicho claro, el mensaje queda genérico y terminas compitiendo solo por precio." },
  { num: "02", title: "Tu imagen no acompaña", desc: "Un logo que no se lee, colores distintos en cada red y una web que no explica qué haces." },
  { num: "03", title: "Pagas anuncios a ciegas", desc: "Promocionas publicaciones sin medir y no sabes qué anuncio trajo a cada cliente." },
  { num: "04", title: "Los interesados se enfrían", desc: "Preguntan, respondes el precio y desaparecen. Nadie hace seguimiento y cobrar también cuesta." },
];

const SOLUTION_CONCEPTS = [
  { icon: Target, title: "Un nicho definido", desc: "Decidimos a quién hablarle antes de gastar en diseño o anuncios." },
  { icon: Palette, title: "Imagen que calza", desc: "Logo, colores y tono coherentes con lo que vendes." },
  { icon: Filter, title: "Un camino de compra", desc: "Contenido, anuncio, landing y CRM conectados entre sí." },
  { icon: PhoneCall, title: "Una venta preparada", desc: "Guion, objeciones y forma de pago listos antes de la llamada." },
];

const PAYMENT_OPTIONS = [
  { icon: CreditCard, title: "Pasarela de pago", desc: "Para vender por tu web o enviar un link. Comparamos Webpay, Mercado Pago, Flow y Fintoc según comisión, plazo de abono e integración." },
  { icon: Smartphone, title: "Máquina POS", desc: "Para cobrar en persona. Vemos si conviene comprar o arrendar, qué comisión pagas y cómo se conecta con tu boleta." },
  { icon: Landmark, title: "Cuenta bancaria", desc: "Separar la plata del negocio de la personal ordena todo. Revisamos qué tipo de cuenta calza con tu situación y qué te van a pedir." },
];

interface ComparisonItem {
  icon: LucideIcon;
  text: string;
}

const IMPROVISED_ITEMS: ComparisonItem[] = [
  { icon: MessageCircle, text: "Partes hablando de ti y das el precio en el primer minuto." },
  { icon: AlertTriangle, text: "Ante un «está caro», bajas el precio de inmediato." },
  { icon: Repeat, text: "Cada llamada es distinta y no sabes qué funcionó." },
  { icon: Clock, text: "Terminas con un «cualquier cosa me avisas»." },
];

const PREPARED_ITEMS: ComparisonItem[] = [
  { icon: Search, text: "Investigas antes y partes con preguntas sobre su problema." },
  { icon: ShieldCheck, text: "Conoces las objeciones frecuentes y respondes con calma." },
  { icon: ClipboardCheck, text: "Sigues un guion flexible y registras el resultado en tu CRM." },
  { icon: CalendarCheck, text: "Cierras con un siguiente paso, una fecha y una forma de pago." },
];

const OBJECTIONS = [
  { q: "«Está muy caro»", a: "No bajes el precio todavía. Pregunta con qué lo compara y vuelve al costo de no resolver el problema. Si es un tema de presupuesto, ajusta el alcance, no el valor de tu trabajo." },
  { q: "«Lo voy a pensar»", a: "Suele haber una duda que no se dijo. Pregunta qué le falta para decidir y acuerda una fecha concreta para retomar." },
  { q: "«Ya tengo a alguien que lo hace»", a: "No critiques al otro proveedor. Pregunta qué le gustaría mejorar y ofrece algo pequeño por donde partir." },
  { q: "«Mándame la información»", a: "Acepta y pide un dato más: qué es lo que más le interesa ver. Así envías algo útil y tienes un motivo para llamar de nuevo." },
];

const PROCESS_STEPS = [
  { icon: FileSearch, title: "Diagnóstico", desc: "Revisamos qué vendes, a quién, por dónde llegan y dónde se pierden." },
  { icon: Target, title: "Nicho y oferta", desc: "Definimos cliente ideal, propuesta de valor y precio." },
  { icon: Palette, title: "Imagen", desc: "Ordenamos logo, colores, tono y presencia digital." },
  { icon: Megaphone, title: "Captación", desc: "Preparamos contenido, landing y cuentas publicitarias." },
  { icon: PhoneCall, title: "Venta y cobro", desc: "Dejamos listos el CRM, el guion, las objeciones y los medios de pago." },
  { icon: RefreshCw, title: "Ajuste", desc: "Miramos los números contigo y corregimos lo que no funciona." },
];

const RESULT_POINTS = [
  "Un cliente ideal definido y un mensaje pensado para esa persona",
  "Logo, colores y tono coherentes en todos tus canales",
  "Cuentas publicitarias a tu nombre, ordenadas y con medición",
  "Un plan de contenido que puedes sostener",
  "Un CRM donde ves quién preguntó, quién compró y a quién llamar",
  "Un guion de venta y respuestas a las objeciones frecuentes",
  "Medios de pago elegidos con comisiones y plazos claros",
];

const FIT_ITEMS = [
  { icon: Rocket, title: "Estás partiendo y no sabes por dónde empezar a vender." },
  { icon: Megaphone, title: "Has pagado publicidad y no sabes si sirvió." },
  { icon: MessageCircle, title: "Te preguntan mucho, pero pocos compran." },
  { icon: Palette, title: "Tu imagen ya no representa lo que ofreces." },
  { icon: CreditCard, title: "Pierdes ventas porque pagarte es complicado." },
];

const TRUST_PRINCIPLES = [
  { icon: Target, title: "Primero el nicho", desc: "No recomendamos invertir en anuncios antes de saber a quién le hablas." },
  { icon: KeyRound, title: "Todo a tu nombre", desc: "Cuentas publicitarias, dominio, CRM y medios de pago quedan bajo tu control." },
  { icon: ShieldCheck, title: "Venta honesta", desc: "Manejar objeciones es entender y aclarar, no presionar a nadie." },
  { icon: Scale, title: "Sin promesas infladas", desc: "No garantizamos un número de ventas. Trabajamos con lo que se puede medir y mejorar." },
];

const FAQ_ITEMS = [
  { q: "¿Ustedes manejan mis redes sociales y mis campañas?", a: "No. Es un servicio de asesoría: definimos la estrategia, ordenamos tus cuentas publicitarias y te enseñamos a leer los resultados. La publicación diaria y la operación de las campañas quedan en tu equipo o en quien tú elijas." },
  { q: "¿La inversión en publicidad está incluida?", a: "No. El presupuesto de anuncios lo pagas directamente a cada plataforma, desde tu propia cuenta. Así siempre sabes cuánto gastas y en qué." },
  { q: "¿Me diseñan el logo?", a: "La asesoría revisa tu logo actual, define qué tipo te conviene y fija paleta y tipografía. Si necesitas un diseño desde cero, lo vemos en el diagnóstico y se cotiza aparte." },
  { q: "¿Incluye la página web o la landing?", a: "Incluye definir qué debe decir y cómo debe estar organizada. Si quieres que la construyamos, lo hacemos con nuestro servicio de Creación y Posicionamiento de Páginas Web." },
  { q: "¿Me ayudan a abrir la cuenta bancaria o a contratar el POS?", a: "Te orientamos para comparar alternativas y preparar los requisitos. La contratación la haces tú con el banco o el proveedor, que son quienes aprueban. No entregamos asesoría financiera ni tributaria." },
  { q: "Me da nervios vender por teléfono. ¿Sirve para mí?", a: "Sí. Preparamos el guion con tus palabras, practicamos la llamada contigo y revisamos las objeciones que más te cuestan." },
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

const EstrategiaComercialServiceView = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageMeta
        title="Estrategia Comercial Digital | - MOT[IA]RZO - LABS"
        description="Asesoría comercial digital para emprendedores y PyMEs en Chile: nicho, imagen y logo, contenido, cuentas publicitarias, landing pages, CRM, llamadas de venta y medios de pago."
        path="/servicios/estrategia-comercial"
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
                <Target className="w-3.5 h-3.5" />
                Estrategia Comercial Digital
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
                Que tu negocio se entienda, se encuentre y se venda
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-5 sm:mb-8 max-w-xl">
                Asesoría comercial de principio a fin: definimos tu nicho, ordenamos tu imagen y tu publicidad, y te preparamos para la llamada de ventas y para cobrar sin enredos.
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
                  src={comHero}
                  shape={2}
                  alt="Consultor revisando en una tablet la estrategia comercial junto a una emprendedora"
                  className="w-full lg:w-[min(100%,calc((100vh-15rem)*4/3))] lg:mx-auto aspect-[4/3] shadow-card-hover"
                />
                <RingLoop color="secondary" className="absolute -bottom-2 -left-2 w-24 h-24" />
                <AccentBlob shape={6} color="secondary" className="absolute bottom-4 right-4 w-7 h-5 opacity-80" />
              </div>
              <div className="absolute right-1 bottom-2 bg-card border border-border rounded-2xl px-4 py-3 shadow-card">
                <p className="font-heading font-extrabold text-sm text-foreground leading-none">De desconocido a cliente</p>
                <p className="text-[11px] text-muted-foreground mt-1">Nicho · Imagen · Venta · Cobro</p>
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
                Tienes un buen producto, pero vender sigue siendo cuesta arriba
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Publicas cuando te acuerdas, pagas un anuncio de vez en cuando y respondes mensajes hasta tarde. Haces mucho, pero cada parte va por su lado: la imagen no calza con el cliente que buscas, el anuncio lleva a una página que no explica y la conversación termina en el precio.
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
                  src={comSolucion}
                  shape={4}
                  alt="Consultor ordenando con un equipo las etapas de su estrategia comercial en una pizarra"
                  className="w-full aspect-[4/3] shadow-card-hover"
                />
                <RingLoop color="primary" className="absolute -bottom-2 -right-2 w-24 h-24" />
                <AccentBlob shape={3} className="absolute top-6 right-2 w-8 h-6 opacity-80" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <PillLabel>La solución</PillLabel>
              <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
                Ordenamos el recorrido completo, desde el nicho hasta el pago
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-9">
                Trabajamos contigo, en tu negocio real. Cada decisión se apoya en la anterior: el nicho define la imagen, la imagen y el mensaje definen el contenido, y todo termina en una conversación de venta para la que estás listo.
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

      <CommercialStrategyServicesSection tone="muted" cta={<PrimaryCta label="Agendar diagnóstico" />} />

      {/* ============ LOGO Y COLORIMETRÍA ============ */}
      <BrandIdentityGuide />

      {/* ============ LLAMADA DE VENTAS Y OBJECIONES ============ */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal className="text-center mb-14 max-w-3xl mx-auto">
            <PillLabel>Llamada de ventas</PillLabel>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
              Una buena llamada se gana antes de marcar
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Vender no es hablar bonito ni insistir. Es entender qué necesita la otra persona, explicar cómo la ayudas y saber qué decir cuando duda.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-6 items-center">
            <ScrollReveal>
              <div className="rounded-2xl border border-border bg-card p-7 md:p-8 h-full">
                <h3 className="font-heading font-extrabold text-sm uppercase tracking-[0.14em] text-muted-foreground mb-5">
                  Llamada improvisada
                </h3>
                <ul className="space-y-3.5">
                  {IMPROVISED_ITEMS.map((it) => (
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
                    Llamada preparada
                  </h3>
                  <ul className="space-y-3.5">
                    {PREPARED_ITEMS.map((it) => (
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
              Practicamos la llamada contigo, con tus clientes y tus objeciones reales.
            </p>
          </ScrollReveal>

          <div className="mt-16">
            <ScrollReveal className="text-center mb-8">
              <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground">
                Cuatro objeciones que vas a escuchar, y cómo responder
              </h3>
            </ScrollReveal>
            <dl className="grid md:grid-cols-2 gap-x-10 gap-y-8">
              {OBJECTIONS.map((o) => (
                <div key={o.q} className="border-t border-border pt-5">
                  <dt className="font-heading font-bold text-base md:text-lg text-foreground mb-2">{o.q}</dt>
                  <dd className="text-sm md:text-base text-muted-foreground leading-relaxed">{o.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ============ MEDIOS DE COBRO ============ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal className="text-center mb-10 max-w-3xl mx-auto">
            <PillLabel>Medios de cobro</PillLabel>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
              Que pagarte sea lo más fácil de toda la compra
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Una venta ya cerrada se puede caer en el pago. Comparamos contigo las alternativas disponibles en Chile y elegimos las que calzan con cómo y dónde vendes.
            </p>
          </ScrollReveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-8 left-[12%] right-[12%] border-t-2 border-dashed border-border"
            />
            <div className="grid md:grid-cols-3 gap-10 md:gap-8">
              {PAYMENT_OPTIONS.map((level, i) => (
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
              Las comisiones y condiciones cambian, así que las revisamos vigentes al momento de decidir.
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
              De la idea de vender más a un sistema para hacerlo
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
                El resultado es una forma de vender que puedes repetir
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-7">
                Dejas de depender de la suerte o de un buen mes. Sabes a quién buscas, qué decirle, dónde encontrarlo y qué hacer cuando muestra interés.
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
              <ServicePhoto src={comResultado} alt="Emprendedora revisando el crecimiento de su negocio en un notebook" shape={2} />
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
                Primero a quién le vendes. Después, cómo
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Es común partir por el logo, seguir con los anuncios y preguntarse por el cliente al final. Trabajamos en el orden contrario, para que cada peso que inviertas en imagen o publicidad apunte a alguien concreto.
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
              Lo que conviene saber antes de empezar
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
                De las últimas diez personas que te preguntaron, ¿cuántas compraron?
              </h2>
              <p className="text-brand-foreground/80 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
                Agenda un diagnóstico y revisemos dónde se están perdiendo tus ventas y qué conviene ordenar primero.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <PrimaryCta label="Agendar diagnóstico" inverse />
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-brand-foreground/80 bg-brand-foreground/10 border border-brand-foreground/20 px-4 py-2.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  Primero el nicho. Después la publicidad.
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
                  src={comCta}
                  shape={4}
                  alt="Consultor y clienta revisando juntos los números de su negocio"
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

export default EstrategiaComercialServiceView;
