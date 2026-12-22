import Link from "next/link";
import { formatDate, type Insight } from "@/lib/insights";
import { KentePattern } from "@/components/svg/KentePattern";

interface ArticleLayoutProps {
  insight: Insight;
  children: React.ReactNode;
}

export function ArticleLayout({ insight, children }: ArticleLayoutProps) {
  return (
    <article>
      <header
        className="article-hero photo-bg"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(14,17,23,0.75) 0%, rgba(14,17,23,0.7) 50%, rgba(14,17,23,1) 100%), url('${insight.image}')`,
        }}
      >
        <KentePattern />
        <div className="section-narrow article-hero-inner">
          <Link href="/insights" className="text-link">
            &larr; All Insights
          </Link>
          <span className="insight-category">{insight.category}</span>
          <h1>{insight.title}</h1>
          <div className="article-byline">
            <span>{insight.author}</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={insight.date}>{formatDate(insight.date)}</time>
          </div>
        </div>
      </header>
      <div className="section article-section">
        <div className="section-narrow">
          <p className="article-excerpt">{insight.excerpt}</p>
          <div className="prose article-body">{children}</div>
        </div>
      </div>
    </article>
  );
}
