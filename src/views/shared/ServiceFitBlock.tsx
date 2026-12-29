import type { LucideIcon } from "lucide-react";
import ScrollReveal from "@/views/shared/ScrollReveal";

interface ServiceFitBlockProps {
  title: string;
  items: { icon: LucideIcon; title: string; desc?: string }[];
  image: string;
  imageAlt: string;
}

/** Contenido de "¿Para quién es este servicio?": foto a un lado y casos al otro. */
const ServiceFitBlock = ({ title, items, image, imageAlt }: ServiceFitBlockProps) => (
  <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
    <ScrollReveal variant="scale">
      <img
        src={image}
        alt={imageAlt}
        width={1280}
        height={960}
        loading="lazy"
        className="w-full aspect-[4/3] rounded-3xl border border-border object-cover shadow-card"
      />
    </ScrollReveal>

    <div>
      <ScrollReveal>
        <span className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-secondary bg-secondary/10 border border-secondary/25 px-4 py-1.5 rounded-full">
          ¿Para quién es este servicio?
        </span>
        <h2 className="font-heading font-bold text-2xl md:text-4xl text-foreground mt-5 mb-8 leading-tight">
          {title}
        </h2>
      </ScrollReveal>
      <ul className="space-y-5">
        {items.map((item, i) => (
          <li key={item.title}>
            <ScrollReveal delay={i * 70} className="flex items-center gap-4">
              <span className="inline-flex w-12 h-12 shrink-0 rounded-2xl bg-primary/8 border border-primary/15 items-center justify-center">
                <item.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-heading font-semibold text-sm md:text-base text-foreground leading-snug">{item.title}</p>
                {item.desc && <p className="text-sm text-muted-foreground leading-relaxed mt-1">{item.desc}</p>}
              </div>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default ServiceFitBlock;
