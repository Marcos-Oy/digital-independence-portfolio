import ScrollReveal from "@/views/shared/ScrollReveal";
import { SERVICE_TECH_LOGOS } from "@/models/serviceTechLogos";

interface ServiceTechLogosProps {
  slug: string;
  className?: string;
}

/** Logos del carrusel que corresponden a un servicio. Va dentro de una sección
 * existente de la página y de su landing. El fondo usa bg-tech-carousel (blanco
 * en ambos temas) porque los logos no se leen sobre fondo oscuro. */
const ServiceTechLogos = ({ slug, className = "mt-12" }: ServiceTechLogosProps) => {
  const groups = SERVICE_TECH_LOGOS[slug];
  if (!groups) return null;

  return (
    <ScrollReveal className={className}>
      <div className="bg-tech-carousel border border-border rounded-2xl px-5 py-7 sm:px-8 space-y-7 shadow-card">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="text-center text-sm font-heading font-semibold text-tech-carousel-foreground mb-5">
              {group.label}
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-6 sm:gap-x-9">
              {group.logos.map((logo) => (
                <li key={logo.alt} className="h-10 w-24 sm:w-28 flex items-center justify-center">
                  <img src={logo.src} alt={logo.alt} title={logo.alt} loading="lazy" className="max-h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground mt-3">
        Las marcas pertenecen a sus respectivos dueños. La selección final depende de tu caso.
      </p>
    </ScrollReveal>
  );
};

export default ServiceTechLogos;
