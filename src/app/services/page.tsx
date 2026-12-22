import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_PILLARS } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CTABand } from "@/components/sections/CTABand";
import { GlowButton } from "@/components/ui/GlowButton";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Five integrated service lines: market entry, market intelligence and expert advisory, bid preparation, technical procurement and in-market execution across Africa.",
  path: "/services",
  keywords: ["Africa business consulting", "African market entry", "Africa procurement advisory"],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        tag="Our Services"
        title={
          <>
            Five Pillars. <span className="gradient-text">One Integrated Partner.</span>
          </>
        }
        description="From the first market assessment to permanent in-market representation, our five service lines cover the full journey of building a business in Africa."
        image="/images/sections/city-aerial.jpg"
      >
        <GlowButton href="/contact" arrow>
          Brief Our Team
        </GlowButton>
      </PageHero>

      <ServicesSection tag="Service Lines" title="Choose Where to Start" />

      <section className="section section-warm">
        <div className="section-center">
          <div className="pillar-index">
            {SERVICE_PILLARS.map((p) => (
              <div
                key={p.slug}
                className="pillar-index-row rv"
                style={{ "--accent": p.color } as React.CSSProperties}
              >
                <div className="pillar-index-head">
                  <span className="service-card-number">{p.number}</span>
                  <h3>{p.title}</h3>
                  <p>{p.tagline}</p>
                  <Link href={`/services/${p.slug}`} className="text-link">
                    View service &rarr;
                  </Link>
                </div>
                <ul className="pillar-index-list">
                  {p.subActivities.map((a) => (
                    <li key={a.title}>{a.title}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
