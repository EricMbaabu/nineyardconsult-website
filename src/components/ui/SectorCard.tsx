import Link from "next/link";
import type { Sector } from "@/types";

export function SectorCard({ sector, delay = 0 }: { sector: Sector; delay?: number }) {
  return (
    <Link
      href={`/sectors/${sector.slug}`}
      className={`sector-card photo-bg rv${delay ? ` rv-d${delay}` : ""}`}
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(14,17,23,0) 0%, rgba(14,17,23,0.85) 100%), url('${sector.image}')`,
      }}
      role="img"
      aria-label={`${sector.title} — ${sector.description}`}
    >
      <div className="sector-card-content">
        <h3>{sector.title}</h3>
        <p>{sector.description}</p>
        <span className="text-link">Explore &rarr;</span>
      </div>
    </Link>
  );
}
