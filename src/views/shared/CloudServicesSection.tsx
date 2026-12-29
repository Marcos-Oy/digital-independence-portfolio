import type { ReactNode } from "react";
import ScrollReveal from "@/views/shared/ScrollReveal";
import {
  Activity,
  Boxes,
  ClipboardCheck,
  CloudUpload,
  Database,
  DatabaseBackup,
  KeyRound,
  PiggyBank,
} from "lucide-react";

export const CLOUD_SERVICES = [
  { icon: ClipboardCheck, title: "Evaluación y plan de migración", desc: "Inventario de servidores, aplicaciones y datos, dependencias entre ellos y estrategia recomendada para cada uno, con costo mensual estimado antes de mover nada." },
  { icon: CloudUpload, title: "Migración de servidores", desc: "Traslado de máquinas virtuales Windows y Linux a la nube por etapas, con pruebas previas y plan de reversa si algo no resulta como se esperaba." },
  { icon: Database, title: "Migración de bases de datos", desc: "Paso de SQL Server, Oracle, MySQL y PostgreSQL a servicios administrados, con validación de integridad y ventana de corte acordada contigo." },
  { icon: Boxes, title: "Modernización de aplicaciones", desc: "Contenedores con Docker y Kubernetes o funciones serverless para las aplicaciones en que el rediseño se justifica por costo o crecimiento." },
  { icon: Activity, title: "Administración y monitoreo", desc: "Operación mensual de tu entorno: disponibilidad, capacidad, actualizaciones, alertas y un informe claro de lo que ocurrió." },
  { icon: PiggyBank, title: "Control de costos (FinOps)", desc: "Presupuestos y alertas de consumo, ajuste de tamaño de recursos, apagado de lo que no se usa y reservas cuando convienen." },
  { icon: KeyRound, title: "Accesos y configuración segura", desc: "Identidades con MFA y mínimo privilegio, cifrado de datos y revisión de configuraciones expuestas dentro del entorno que administramos." },
  { icon: DatabaseBackup, title: "Respaldo y recuperación", desc: "Copias automáticas y un plan de recuperación con tiempos objetivo (RTO y RPO) definidos y probados, no supuestos." },
];

interface CloudServicesSectionProps {
  tone?: "muted" | "background";
  cta?: ReactNode;
}

const CloudServicesSection = ({ tone = "muted", cta }: CloudServicesSectionProps) => (
  <section id="servicios-nube" className={`py-16 md:py-24 ${tone === "muted" ? "bg-muted" : "bg-background"} scroll-mt-20`}>
    <div className="container mx-auto px-4 max-w-6xl">
      <ScrollReveal className="text-center mb-12">
        <span className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-secondary bg-secondary/10 border border-secondary/25 px-4 py-1.5 rounded-full">
          Qué incluye
        </span>
        <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 leading-tight max-w-2xl mx-auto">
          Desde el primer inventario hasta la operación de cada mes
        </h2>
      </ScrollReveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CLOUD_SERVICES.map((svc, i) => (
          <ScrollReveal key={svc.title} delay={(i % 4) * 70}>
            <article className="h-full bg-card border border-border rounded-2xl p-6 shadow-card">
              <span className="inline-flex w-10 h-10 rounded-lg gradient-brand items-center justify-center shadow-brand mb-4">
                <svc.icon className="w-4.5 h-4.5 text-primary-foreground" strokeWidth={1.8} />
              </span>
              <h3 className="font-heading font-bold text-sm md:text-base text-foreground mb-2">{svc.title}</h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>
      {cta && <div className="text-center mt-12">{cta}</div>}
    </div>
  </section>
);

export default CloudServicesSection;
