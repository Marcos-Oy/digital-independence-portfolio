import type { ReactNode } from "react";
import ScrollReveal from "@/views/shared/ScrollReveal";
import { CheckCircle2 } from "lucide-react";
import azureLogo from "@/assets/cloud/azure.png";
import googleCloudLogo from "@/assets/cloud/googlecloud.png";
import oracleLogo from "@/assets/cloud/oracle.png";
import awsLogo from "@/assets/cloud/aws.png";
import dockerLogo from "@/assets/logos/docker.png";
import kubernetesLogo from "@/assets/logos/kubernetes.png";
import linuxLogo from "@/assets/logos/linux.png";
import winserverLogo from "@/assets/logos/winserver.png";
import sqlserverLogo from "@/assets/logos/sqlserver.png";
import postgresqlLogo from "@/assets/logos/postgresql.png";
import mysqlLogo from "@/assets/logos/mysql.png";

export const CLOUD_PROVIDERS = [
  {
    name: "Microsoft Azure",
    logo: azureLogo,
    fit: "Conviene si ya trabajas con Microsoft 365, Windows Server o SQL Server.",
    services: ["Azure Virtual Machines", "Azure SQL y Cosmos DB", "Azure Kubernetes Service (AKS)", "Azure Functions"],
  },
  {
    name: "Google Cloud",
    logo: googleCloudLogo,
    fit: "Conviene si tu prioridad son los datos, la analítica y la inteligencia artificial.",
    services: ["Compute Engine", "BigQuery y Cloud SQL", "Google Kubernetes Engine (GKE)", "Cloud Run y Vertex AI"],
  },
  {
    name: "Oracle Cloud",
    logo: oracleLogo,
    fit: "Conviene si tu operación depende de bases de datos o de un ERP de Oracle.",
    services: ["OCI Compute", "Autonomous Database", "Kubernetes Engine (OKE)", "Object Storage"],
  },
  {
    name: "Amazon Web Services",
    logo: awsLogo,
    fit: "Conviene si buscas un catálogo amplio y maduro para cargas muy distintas.",
    services: ["Amazon EC2", "Amazon RDS y S3", "Amazon ECS y EKS", "AWS Lambda"],
  },
];

const ECOSYSTEM = [
  { src: winserverLogo, alt: "Windows Server" },
  { src: linuxLogo, alt: "Linux" },
  { src: dockerLogo, alt: "Docker" },
  { src: kubernetesLogo, alt: "Kubernetes" },
  { src: sqlserverLogo, alt: "SQL Server" },
  { src: postgresqlLogo, alt: "PostgreSQL" },
  { src: mysqlLogo, alt: "MySQL" },
];

/** Logos de los proveedores en una sola tarjeta, para el hero. El fondo usa
 * bg-tech-carousel (blanco en ambos temas), igual que el carrusel del inicio,
 * porque los logos oficiales no se leen sobre fondo oscuro. */
export const CloudProviderLogos = ({ className = "" }: { className?: string }) => (
  <ul className={`grid grid-cols-4 items-center gap-4 sm:gap-6 bg-tech-carousel border border-border rounded-2xl px-5 py-4 shadow-card ${className}`}>
    {CLOUD_PROVIDERS.map((p) => (
      <li key={p.name} className="flex items-center justify-center h-8 sm:h-10">
        <img src={p.logo} alt={p.name} className="max-h-full max-w-full object-contain" />
      </li>
    ))}
  </ul>
);

interface CloudProvidersSectionProps {
  tone?: "muted" | "background";
  cta?: ReactNode;
}

const CloudProvidersSection = ({ tone = "muted", cta }: CloudProvidersSectionProps) => (
  <section id="proveedores-nube" className={`py-16 md:py-24 ${tone === "muted" ? "bg-muted" : "bg-background"} scroll-mt-20`}>
    <div className="container mx-auto px-4 max-w-6xl">
      <ScrollReveal className="text-center mb-12 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-secondary bg-secondary/10 border border-secondary/25 px-4 py-1.5 rounded-full">
          Proveedores
        </span>
        <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-5 leading-tight">
          La nube correcta depende de lo que ya tienes
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          Comparamos Azure, Google Cloud, Oracle Cloud y AWS según tus sistemas
          actuales, tu presupuesto y dónde deben quedar tus datos. Los cuatro
          cuentan con centros de datos en Chile.
        </p>
      </ScrollReveal>

      <div className="grid sm:grid-cols-2 gap-6">
        {CLOUD_PROVIDERS.map((p, i) => (
          <ScrollReveal key={p.name} delay={(i % 2) * 80}>
            <article className="h-full bg-card border border-border rounded-2xl overflow-hidden shadow-card">
              <div className="bg-tech-carousel border-b border-border h-32 flex items-center justify-center px-8">
                <img src={p.logo} alt={`Logo de ${p.name}`} loading="lazy" className="max-h-16 max-w-[210px] object-contain" />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">{p.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.fit}</p>
                <ul className="grid lg:grid-cols-2 gap-x-4 gap-y-2">
                  {p.services.map((s) => (
                    <li key={s} translate="no" className="notranslate flex items-start gap-2 text-xs md:text-sm text-foreground/85">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={120} className="mt-8">
        <ul aria-label="Sistemas y bases de datos que migramos" className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 bg-tech-carousel border border-border rounded-2xl px-6 py-6">
          {ECOSYSTEM.map((l) => (
            <li key={l.alt} className="h-10 w-28 flex items-center justify-center">
              <img src={l.src} alt={l.alt} loading="lazy" className="max-h-full max-w-full object-contain" />
            </li>
          ))}
        </ul>
        <p className="text-center text-xs text-muted-foreground mt-4 max-w-2xl mx-auto">
          Trabajamos de forma independiente. Las marcas y logotipos pertenecen a
          sus respectivos dueños y su uso no implica patrocinio ni certificación.
        </p>
      </ScrollReveal>
      {cta && <div className="text-center mt-12">{cta}</div>}
    </div>
  </section>
);

export default CloudProvidersSection;
