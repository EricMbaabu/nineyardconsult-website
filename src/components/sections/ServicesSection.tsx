import { SERVICE_PILLARS } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { MudclothPattern } from "@/components/svg/MudclothPattern";

interface ServicesSectionProps {
  tag?: string;
  title?: string;
  lead?: string;
  warm?: boolean;
}

export function ServicesSection({
  tag = "What We Do",
  title = "Five Pillars of African Market Strategy",
  lead,
  warm = false,
}: ServicesSectionProps) {
  const top = SERVICE_PILLARS.slice(0, 3);
  const bottom = SERVICE_PILLARS.slice(3);
  return (
    <section className={`section${warm ? " section-warm" : ""}`} id="services">
      <MudclothPattern />
      <div className="section-center">
        <SectionHeader tag={tag} title={title} lead={lead} center />
        <div className="services-grid">
          {top.map((p, i) => (
            <ServiceCard key={p.slug} pillar={p} delay={i} />
          ))}
        </div>
        <div className="services-bottom-row">
          {bottom.map((p, i) => (
            <ServiceCard key={p.slug} pillar={p} delay={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
