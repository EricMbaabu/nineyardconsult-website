import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPillar, getSector, SECTORS } from "@/lib/constants";
import { getInsightsByCategories } from "@/lib/insights";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { GlowButton } from "@/components/ui/GlowButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InsightCard } from "@/components/ui/InsightCard";
import { SectorCard } from "@/components/ui/SectorCard";
import { CTABand } from "@/components/sections/CTABand";
import { FAQSection } from "@/components/ui/FAQSection";
import { RichText } from "@/components/ui/RichText";
import { faqSchema } from "@/lib/constants";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};
  return pageMetadata({
    title: `${sector.title} in Africa`,
    description: `${sector.description} Market entry, intelligence, procurement and in-market execution support from Nineyard Consult.`,
    path: `/sectors/${sector.slug}`,
    image: sector.image,
  });
}

export default async function SectorPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  const pillars = sector.pillars.map(getPillar).filter((p) => p !== undefined);
  const insights = getInsightsByCategories(sector.insightCategories, 3);
  const otherSectors = SECTORS.filter((s) => s.slug !== sector.slug).slice(0, 3);

  return (
    <>
      <PageHero tag="Sector Expertise" title={sector.title} description={sector.description} image={sector.image}>
        <GlowButton href="/contact" arrow>
          Discuss Your Sector
        </GlowButton>
      </PageHero>

      <section className="section">
        <div className="section-center overview-grid">
          <div className="rv">
            <span className="section-tag">Market Context</span>
            <h2 className="section-title">The African Opportunity</h2>
          </div>
          <div className="prose rv rv-d1">
            {sector.context.map((p) => (
              <RichText key={p.slice(0, 32)}>{p}</RichText>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <div className="section-center">
          <SectionHeader tag="How Nineyard Helps" title="Services for This Sector" center />
          <div className="sector-pillars">
            {pillars.map((p, i) => (
              <Link
                key={p.slug}
                href={`/services/${p.slug}`}
                className={`sector-pillar glass-card rv rv-d${(i % 4) + 1}`}
                style={{ "--accent": p.color } as React.CSSProperties}
              >
                <span className="service-card-number">{p.number}</span>
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
                <span className="text-link">Learn More &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-center">
          <SectionHeader
            tag="Representative Engagements"
            title="The Kind of Work We Do"
            lead="Illustrative examples of the engagements we support in this sector."
            center
          />
          <div className="highlights-grid">
            {sector.highlights.map((h, i) => (
              <div key={h.title} className={`highlight-card glass-card rv rv-d${i + 1}`}>
                <h3>{h.title}</h3>
                <p>{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {insights.length > 0 && (
        <section className="section section-warm">
          <div className="section-center">
            <SectionHeader tag="Related Insights" title="Perspectives on This Sector" center />
            <div className="related-insights">
              {insights.map((i) => (
                <InsightCard key={i.slug} insight={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-center">
          <SectionHeader tag="Explore More" title="Other Sectors" center />
          <div className="sectors-grid">
            {otherSectors.map((s, i) => (
              <SectorCard key={s.slug} sector={s} delay={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {sector.faqs.length > 0 && (
        <>
          <FAQSection faqs={sector.faqs} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(sector.faqs)) }}
          />
        </>
      )}

      <CTABand title={`Growing in ${sector.title}?`} />
    </>
  );
}
