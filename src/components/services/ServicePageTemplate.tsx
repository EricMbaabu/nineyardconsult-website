import Link from "next/link";
import { notFound } from "next/navigation";
import { getPillar, getSector, SERVICE_PILLARS } from "@/lib/constants";
import { PageHero } from "@/components/ui/PageHero";
import { GlowButton } from "@/components/ui/GlowButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABand } from "@/components/sections/CTABand";
import { FAQSection } from "@/components/ui/FAQSection";
import { RichText } from "@/components/ui/RichText";
import { faqSchema } from "@/lib/constants";
import { MudclothPattern } from "@/components/svg/MudclothPattern";

export function ServicePageTemplate({ slug }: { slug: string }) {
  const pillar = getPillar(slug);
  if (!pillar) notFound();

  const sectors = pillar.relatedSectors.map(getSector).filter((s) => s !== undefined);
  const others = SERVICE_PILLARS.filter((p) => p.slug !== pillar.slug);
  const accentStyle = { "--accent": pillar.color } as React.CSSProperties;

  return (
    <div style={accentStyle}>
      <PageHero
        tag={`Service ${pillar.number}`}
        title={pillar.title}
        description={pillar.tagline}
        image={pillar.image}
        accent={pillar.color}
      >
        <GlowButton href="/contact" arrow>
          Discuss Your Needs
        </GlowButton>
      </PageHero>

      {/* Overview */}
      <section className="section">
        <div className="section-center overview-grid">
          <div className="rv">
            <span className="section-tag">Overview</span>
            <h2 className="section-title">{pillar.description}</h2>
          </div>
          <div className="prose rv rv-d1">
            {pillar.overview.map((p) => (
              <RichText key={p.slice(0, 32)}>{p}</RichText>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-activities */}
      <section className="section section-warm">
        <MudclothPattern />
        <div className="section-center">
          <SectionHeader tag="What We Deliver" title="Our Capabilities" center />
          <div className="activities-grid">
            {pillar.subActivities.map((a, i) => (
              <div key={a.title} className={`activity-card glass-card rv rv-d${(i % 4) + 1}`}>
                <span className="activity-icon" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for + engagement model */}
      <section className="section">
        <div className="section-center two-col">
          <div className="rv">
            <span className="section-tag">Who It&apos;s For</span>
            <h2 className="section-title">Clients We Serve</h2>
            <ul className="check-list">
              {pillar.audiences.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="rv rv-d1">
            <span className="section-tag">Engagement Model</span>
            <h2 className="section-title">How We Work Together</h2>
            <div className="engagement-list">
              {pillar.engagementModels.map((m) => (
                <div key={m.title} className="engagement-item">
                  <h4>{m.title}</h4>
                  <p>{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related sectors */}
      <section className="section section-warm">
        <div className="section-center">
          <SectionHeader tag="Related Sectors" title="Where This Service Applies" center />
          <div className="chip-row rv">
            {sectors.map((s) => (
              <Link key={s.slug} href={`/sectors/${s.slug}`} className="chip">
                {s.title} &rarr;
              </Link>
            ))}
          </div>
          <div className="other-services rv">
            <h3>Explore other services</h3>
            <div className="other-services-list">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  href={`/services/${p.slug}`}
                  className="other-service"
                  style={{ "--accent": p.color } as React.CSSProperties}
                >
                  <span>{p.number}</span>
                  {p.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {pillar.faqs.length > 0 && (
        <>
          <FAQSection faqs={pillar.faqs} accent={pillar.color} />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(pillar.faqs)) }}
          />
        </>
      )}

      <CTABand
        title="Discuss Your Needs"
        text={`Tell us what you’re working on and we’ll show you how our ${pillar.title} team can help.`}
        buttonLabel="Contact Our Team"
      />
    </div>
  );
}
