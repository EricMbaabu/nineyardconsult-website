import Link from "next/link";
import { getAllInsights, INSIGHTS_PAGE_SIZE } from "@/lib/insights";
import { PageHero } from "@/components/ui/PageHero";
import { InsightCard } from "@/components/ui/InsightCard";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { CTABand } from "@/components/sections/CTABand";

/**
 * Splits articles into the featured block (featured + 2 newest others, shown on
 * page 1 only) and the remaining pool, which is paginated in a grid.
 */
function partitionInsights() {
  const all = getAllInsights();
  const featured = all.find((i) => i.featured) ?? all[0];
  const rest = all.filter((i) => i.slug !== featured?.slug);
  return { featured, topRow: rest.slice(0, 2), pool: rest.slice(2) };
}

export function getInsightsPageCount(): number {
  return Math.max(1, Math.ceil(partitionInsights().pool.length / INSIGHTS_PAGE_SIZE));
}

const pageHref = (n: number) => (n === 1 ? "/insights" : `/insights/page/${n}`);

/** Insights index. Page 1 shows the featured layout; every page shows a slice of the grid. */
export function InsightsIndex({ page }: { page: number }) {
  const { featured, topRow, pool } = partitionInsights();
  const totalPages = getInsightsPageCount();
  const start = (page - 1) * INSIGHTS_PAGE_SIZE;
  const gridItems = pool.slice(start, start + INSIGHTS_PAGE_SIZE);

  return (
    <>
      <PageHero
        tag="Insights"
        title={
          <>
            Perspectives on <span className="gradient-text">African Markets</span>
          </>
        }
        description="Analysis, playbooks and field notes from our work across Africa's most dynamic markets and sectors."
        image="/images/insights/solar-panel-farm.jpg"
      />

      <section className="section">
        <div className="section-center">
          {page === 1 && featured && (
            <div className="insights-grid">
              <InsightCard insight={featured} large />
              {topRow.map((i) => (
                <InsightCard key={i.slug} insight={i} />
              ))}
            </div>
          )}

          {gridItems.length > 0 && (
            <div className="articles-grid">
              {gridItems.map((i) => (
                <ArticleCard key={i.slug} insight={i} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="pagination" aria-label="Insights pages">
              {page > 1 && (
                <Link href={pageHref(page - 1)} className="page-link">
                  &larr; Newer
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((n) => (
                <Link
                  key={n}
                  href={pageHref(n)}
                  className={`page-link${n === page ? " current" : ""}`}
                  aria-current={n === page ? "page" : undefined}
                >
                  {n}
                </Link>
              ))}
              {page < totalPages && (
                <Link href={pageHref(page + 1)} className="page-link">
                  Older &rarr;
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>

      <CTABand
        title="Have a Question About an African Market?"
        text="Our team and expert network can help you get to a decision faster."
      />
    </>
  );
}
