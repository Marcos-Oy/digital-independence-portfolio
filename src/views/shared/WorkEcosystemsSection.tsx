import type { ReactNode } from "react";
import { AtSign, Inbox, MailCheck, Users } from "lucide-react";
import ScrollReveal from "@/views/shared/ScrollReveal";
import ServiceTechLogos from "@/views/shared/ServiceTechLogos";
import EcosystemAdvisor from "@/views/shared/EcosystemAdvisor";
import google from "@/assets/logos/google.png";
import microsoft from "@/assets/logos/microsoft.png";
import gmail from "@/assets/logos/gmail.png";
import googledrive from "@/assets/logos/googledrive.png";
import googledocs from "@/assets/logos/googledocs.png";
import googlesheets from "@/assets/logos/googlesheets.png";
import googleslides from "@/assets/logos/googleslides.png";
import googlemeet from "@/assets/logos/googlemeet.png";
import outlook from "@/assets/logos/outlook.png";
import onedrive from "@/assets/logos/onedrive.png";
import word from "@/assets/logos/word.png";
import excel from "@/assets/logos/excel.png";
import powerpoint from "@/assets/logos/powerpoint.png";
import teams from "@/assets/logos/teams.png";
import windows11 from "@/assets/logos/windows11.png";
import apple from "@/assets/logos/apple.png";
import chromebook from "@/assets/logos/chromebook.png";

export const ECOSYSTEM_TOOLS = [
  { need: "Correo", google: "Gmail", googleIcon: gmail, googleNote: "Muy buena búsqueda y simple de aprender.", microsoft: "Outlook", microsoftIcon: outlook, microsoftNote: "Reglas, carpetas y calendario más completos." },
  { need: "Archivos", google: "Drive", googleIcon: googledrive, googleNote: "Espacio compartido por toda la empresa.", microsoft: "OneDrive y SharePoint", microsoftIcon: onedrive, microsoftNote: "Espacio por persona y sitios por equipo." },
  { need: "Documentos", google: "Docs", googleIcon: googledocs, googleNote: "Editar entre varios es su fuerte.", microsoft: "Word", microsoftIcon: word, microsoftNote: "Mejor para formatos largos y formales." },
  { need: "Planillas", google: "Sheets", googleIcon: googlesheets, googleNote: "Ágil para planillas compartidas.", microsoft: "Excel", microsoftIcon: excel, microsoftNote: "Superior en macros, modelos y mucho volumen." },
  { need: "Presentaciones", google: "Slides", googleIcon: googleslides, googleNote: "Rápido y colaborativo.", microsoft: "PowerPoint", microsoftIcon: powerpoint, microsoftNote: "Más control de diseño y animación." },
  { need: "Reuniones y chat", google: "Meet y Chat", googleIcon: googlemeet, googleNote: "Entras desde el navegador, sin instalar.", microsoft: "Teams", microsoftIcon: teams, microsoftNote: "Chat, archivos y reuniones en un solo lugar." },
  { need: "Inteligencia artificial", google: "Gemini", googleNote: "Integrado en Gmail, Docs y Meet según el plan.", microsoft: "Copilot", microsoftNote: "Chat incluido; la versión completa se paga aparte." },
];

/** Precios de lista en EE. UU., por usuario al mes con compromiso anual,
 * consultados en diciembre de 2026. Revisar antes de cambiar la fecha visible. */
const PLANS = [
  { level: "Básico", price: "US$ 7", google: "Business Starter", googleNote: "Correo con tu dominio y 30 GB por usuario.", microsoft: "Business Basic", microsoftNote: "Correo con tu dominio, 1 TB en OneDrive y Office solo en la web." },
  { level: "Intermedio", price: "US$ 14", google: "Business Standard", googleNote: "2 TB por usuario y reuniones con grabación.", microsoft: "Business Standard", microsoftNote: "Suma Word, Excel y PowerPoint instalados en el computador." },
  { level: "Con más seguridad", price: "US$ 22", google: "Business Plus", googleNote: "5 TB por usuario, retención de correos y más control de equipos.", microsoft: "Business Premium", microsoftNote: "Suma administración de equipos y protección avanzada." },
];

const EMAIL_POINTS = [
  { icon: AtSign, title: "Con tu dominio", desc: "contacto@tuempresa.cl da más confianza que un correo gratuito. Los dos ecosistemas lo permiten." },
  { icon: MailCheck, title: "Que llegue a destino", desc: "Configuramos SPF, DKIM y DMARC para reducir la suplantación y que tus correos no terminen en spam." },
  { icon: Inbox, title: "Correos compartidos", desc: "Para ventas@ o soporte@, Microsoft ofrece buzones compartidos y Google lo resuelve con grupos o acceso delegado." },
  { icon: Users, title: "Cuando alguien se va", desc: "La cuenta queda en la empresa. Definimos quién recibe sus correos y archivos, y cómo se cierra el acceso." },
];

const DEVICES = [
  {
    logo: windows11,
    name: "Windows",
    fit: "Contabilidad, ERP, facturación, Excel avanzado, Power BI Desktop o Access.",
    watch: "Hay equipos muy distintos en calidad. Lo barato suele salir caro a los dos años.",
    cost: "Rango amplio: desde lo básico hasta lo profesional.",
  },
  {
    logo: apple,
    name: "MacBook",
    fit: "Diseño, video, desarrollo y personas que viajan y necesitan buena batería.",
    watch: "Algunos programas chilenos y Power BI Desktop no tienen versión para Mac.",
    cost: "La inversión inicial más alta, con buena duración y reventa.",
  },
  {
    logo: chromebook,
    name: "Chromebook",
    fit: "Atención de público, ventas, salas de clase y puestos que usan solo el navegador.",
    watch: "No instala programas de Windows. Google anunció actualizaciones de ChromeOS hasta mediados de 2034: revisa la fecha de cada modelo.",
    cost: "Suele ser la opción más económica de comprar y administrar.",
  },
];

const Heading = ({ label, title, text }: { label: string; title: string; text: string }) => (
  <ScrollReveal className="text-center mb-12 max-w-3xl mx-auto">
    <span className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-secondary bg-secondary/10 border border-secondary/25 px-4 py-1.5 rounded-full">
      {label}
    </span>
    <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">{title}</h2>
    <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{text}</p>
  </ScrollReveal>
);

const Logo = ({ src, alt }: { src: string; alt: string }) => (
  <span className="flex items-center justify-center h-16 md:h-20 rounded-2xl bg-tech-carousel border border-border px-4">
    <img src={src} alt={alt} loading="lazy" className="max-h-8 md:max-h-10 max-w-full w-auto object-contain" />
  </span>
);

const Cell = ({ brand, name, note, icon }: { brand: string; name: string; note: string; icon?: string }) => (
  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3.5">
    {icon && (
      <span className="inline-flex w-10 h-10 rounded-lg bg-tech-carousel border border-border items-center justify-center shrink-0">
        <img src={icon} alt="" loading="lazy" className="max-w-6 max-h-6 object-contain" />
      </span>
    )}
    <div>
    <p className="font-heading font-bold text-sm md:text-base text-foreground mb-1">
      <span className="sr-only">{brand}: </span>
      <span translate="no" className="notranslate">{name}</span>
    </p>
    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{note}</p>
    </div>
  </div>
);

const ROW = "grid grid-cols-2 md:grid-cols-[1fr_1.4fr_1.4fr] gap-x-4 md:gap-x-10 gap-y-2";

const WorkEcosystemsSection = ({ cta }: { cta?: ReactNode }) => (
  <>
    <section id="google-vs-microsoft" className="py-16 md:py-24 bg-muted scroll-mt-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <Heading
          label="Google vs. Microsoft"
          title="Las mismas tareas, dos maneras de trabajar"
          text="Los dos resuelven correo, archivos y reuniones. La diferencia está en cómo trabaja tu equipo cada día."
        />
        <ScrollReveal>
          <div className={`${ROW} items-center mb-2`}>
            <span className="hidden md:block font-heading font-bold text-sm text-muted-foreground">Necesidad</span>
            <Logo src={google} alt="Google Workspace" />
            <Logo src={microsoft} alt="Microsoft 365" />
          </div>
          <ul>
            {ECOSYSTEM_TOOLS.map((t) => (
              <li key={t.need} className={`${ROW} py-5 border-b border-border`}>
                <h3 className="col-span-2 md:col-span-1 font-heading font-semibold text-sm md:text-base text-primary">{t.need}</h3>
                <Cell brand="Google" name={t.google} note={t.googleNote} icon={t.googleIcon} />
                <Cell brand="Microsoft" name={t.microsoft} note={t.microsoftNote} icon={t.microsoftIcon} />
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ServiceTechLogos slug="ecosistemas-de-trabajo" />
      </div>
    </section>

    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <Heading
          label="Correo corporativo"
          title="El correo es lo primero que se nota cuando está mal hecho"
          text="Elijas el ecosistema que elijas, estas cuatro cosas tienen que quedar resueltas desde el inicio."
        />
        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
          {EMAIL_POINTS.map((e, i) => (
            <ScrollReveal key={e.title} delay={(i % 2) * 80}>
              <div className="flex gap-4">
                <span className="inline-flex w-11 h-11 rounded-xl bg-primary/8 border border-primary/15 items-center justify-center shrink-0">
                  <e.icon className="w-5 h-5 text-primary" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-heading font-bold text-base text-foreground mb-1">{e.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4 max-w-5xl">
        <Heading
          label="Costos"
          title="La licencia cuesta casi lo mismo. Lo que cambia es el resto"
          text="Los planes de ambos parten en valores muy parecidos. Lo que inclina la balanza es capacitar, migrar los correos y qué computadores necesita cada persona."
        />
        <ScrollReveal>
          <ul className="border-t border-border">
            {PLANS.map((p) => (
              <li key={p.level} className={`${ROW} py-6 border-b border-border`}>
                <div className="col-span-2 md:col-span-1">
                  <h3 className="font-heading font-semibold text-sm md:text-base text-primary">{p.level}</h3>
                  <p className="font-heading font-extrabold text-xl md:text-2xl text-foreground">{p.price}</p>
                </div>
                <Cell brand="Google" name={p.google} note={p.googleNote} />
                <Cell brand="Microsoft" name={p.microsoft} note={p.microsoftNote} />
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed mt-5">
            Precios de lista de referencia en Estados Unidos, por usuario al mes con compromiso anual y sin impuestos,
            consultados en diciembre de 2026. Cambian según país, promociones y forma de pago: los confirmamos al cotizar.
          </p>
        </ScrollReveal>
      </div>
    </section>

    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <Heading
          label="Equipos"
          title="¿Windows, MacBook o Chromebook?"
          text="No todos necesitan el mismo computador. Lo definimos por puesto de trabajo, según los programas que usa cada persona."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {DEVICES.map((d, i) => (
            <ScrollReveal key={d.name} delay={i * 80}>
              <article className="h-full bg-card border border-border rounded-2xl p-6 md:p-7 shadow-card">
                <div className="mb-5">
                  <Logo src={d.logo} alt="" />
                </div>
                <h3 translate="no" className="notranslate font-heading font-bold text-xl text-foreground mb-4">{d.name}</h3>
                <dl className="space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-foreground">Conviene para</dt>
                    <dd className="text-muted-foreground">{d.fit}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Ten en cuenta</dt>
                    <dd className="text-muted-foreground">{d.watch}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Costo</dt>
                    <dd className="text-muted-foreground">{d.cost}</dd>
                  </div>
                </dl>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section id="orientador" className="py-16 md:py-24 bg-muted scroll-mt-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <Heading
          label="Oriéntate en un minuto"
          title="¿Cuál le podría convenir a tu empresa?"
          text="Responde cinco preguntas y mira hacia dónde se inclina tu caso. No guardamos tus respuestas."
        />
        <EcosystemAdvisor />
        {cta && <div className="text-center mt-12">{cta}</div>}
      </div>
    </section>
  </>
);

export default WorkEcosystemsSection;
