import { SECTORS } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectorCard } from "@/components/ui/SectorCard";

export function SectorsSection() {
  return (
    <section className="section section-warm" id="sectors">
      <div className="section-center">
        <SectionHeader tag="Where We Operate" title="Sector Expertise" center />
        <div className="sectors-grid">
          {SECTORS.map((s, i) => (
            <SectorCard key={s.slug} sector={s} delay={i % 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
