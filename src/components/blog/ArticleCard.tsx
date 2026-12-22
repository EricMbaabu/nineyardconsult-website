import Link from "next/link";
import { formatDate, type InsightMeta } from "@/lib/insights";

/** Blog index card: photo header with text body. */
export function ArticleCard({ insight }: { insight: InsightMeta }) {
  return (
    <Link href={`/insights/${insight.slug}`} className="article-card glass-card rv">
      <div
        className="article-card-img photo-bg"
        style={{ backgroundImage: `url('${insight.image}')` }}
        aria-hidden="true"
      />
      <div className="article-card-body">
        <div className="article-meta">
          <span className="insight-category">{insight.category}</span>
          <time dateTime={insight.date}>{formatDate(insight.date)}</time>
        </div>
        <h3>{insight.title}</h3>
        <p>{insight.excerpt}</p>
        <span className="text-link">Read More &rarr;</span>
      </div>
    </Link>
  );
}
