import { getFeaturedInsights } from "@/lib/insights";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InsightCard } from "@/components/ui/InsightCard";
import { GlowButton } from "@/components/ui/GlowButton";

export function InsightsSection() {
  const [featured, ...rest] = getFeaturedInsights(3);
  if (!featured) return null;
  return (
    <section className="section" id="insights">
      <div className="section-center">
        <SectionHeader tag="Insights" title="Perspectives on African Markets" center />
        <div className="insights-grid">
          <InsightCard insight={featured} large />
          {rest.map((i) => (
            <InsightCard key={i.slug} insight={i} />
          ))}
        </div>
        <div className="section-actions">
          <GlowButton href="/insights" variant="outline" arrow>
            All Insights
          </GlowButton>
        </div>
      </div>
    </section>
  );
}
