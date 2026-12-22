import Link from "next/link";
import type { InsightMeta } from "@/lib/insights";

interface InsightCardProps {
  insight: InsightMeta;
  large?: boolean;
  className?: string;
}

export function InsightCard({ insight, large = false, className = "" }: InsightCardProps) {
  return (
    <Link
      href={`/insights/${insight.slug}`}
      className={`insight-card photo-bg rv${large ? " insight-card-large" : ""} ${className}`}
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(14,17,23,0.1) 0%, rgba(14,17,23,0.92) 75%), url('${insight.image}')`,
      }}
    >
      <div className="insight-card-content">
        <span className="insight-category">{insight.category}</span>
        <h3>{insight.title}</h3>
        <p>{insight.excerpt}</p>
        <span className="text-link">Read More &rarr;</span>
      </div>
    </Link>
  );
}
