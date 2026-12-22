import Link from "next/link";
import type { ServicePillar } from "@/types";

export function ServiceCard({ pillar, delay = 0 }: { pillar: ServicePillar; delay?: number }) {
  return (
    <Link
      href={`/services/${pillar.slug}`}
      className={`service-card glass-card rv${delay ? ` rv-d${delay}` : ""}`}
      style={{ "--accent": pillar.color } as React.CSSProperties}
    >
      <div
        className="service-card-img photo-bg"
        style={{ backgroundImage: `url('${pillar.image}')` }}
        aria-hidden="true"
      />
      <div className="service-card-body">
        <span className="service-card-number">{pillar.number}</span>
        <h3>{pillar.title}</h3>
        <p>{pillar.description}</p>
        <span className="text-link">Learn More &rarr;</span>
      </div>
    </Link>
  );
}
