import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_INFO, SECTORS } from "@/lib/constants";
import { PageHero } from "@/components/ui/PageHero";
import { GlowButton } from "@/components/ui/GlowButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABand } from "@/components/sections/CTABand";
import { MudclothPattern } from "@/components/svg/MudclothPattern";

export const metadata: Metadata = pageMetadata({
  title: "Expert Network",
  description:
    "On-demand access to vetted African market practitioners for expert consultation calls, due diligence and market sizing. Experts can apply to join our network.",
  path: "/expert-network",
  keywords: ["Africa expert consultation", "African market practitioners", "GLG Africa", "African expert network"],
});

const STEPS = [
  { title: "Brief Us", description: "Share your question, target market and timeline. We clarify scope and compliance requirements." },
  { title: "We Match", description: "We source and vet practitioners from our network and beyond, then share anonymised profiles." },
  { title: "You Connect", description: "Choose your experts and we schedule calls — typically within days, with full compliance support." },
];

const USE_CASES = [
  { title: "Due Diligence", description: "Test commercial assumptions with operators, distributors and customers before you invest." },
  { title: "Market Sizing", description: "Validate demand, pricing and growth estimates with people who see the market every day." },
  { title: "Competitive Analysis", description: "Understand competitor strategies, distribution reach and positioning from former insiders." },
  { title: "Regulatory Insight", description: "Clarify licensing, registration and policy questions with former officials and practitioners." },
];

const CRITERIA = [
  { title: "Sector Depth", description: "Senior, hands-on experience in one of our focus sectors — as an operator, advisor or regulator." },
  { title: "Market Presence", description: "Current or recent first-hand knowledge of one or more African markets." },
  { title: "Willingness to Advise", description: "Availability for paid consultations and a commitment to confidentiality and compliance." },
];

export default function ExpertNetworkPage() {
  const applyHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent("Expert Network Application")}&body=${encodeURIComponent(
    "Name:\nSector expertise:\nMarkets covered:\nCurrent / most recent role:\nLinkedIn profile:\n"
  )}`;

  return (
    <>
      <PageHero
        tag="Expert Network"
        title={
          <>
            Access Africa&apos;s <span className="gradient-text">Leading Practitioners</span>
          </>
        }
        description="On-demand access to vetted operators, distributors, regulators and executives across African markets — for investors, consultancies and corporate teams."
        image="/images/services/trading-screen.jpg"
      >
        <GlowButton href="/contact" arrow>
          Brief Our Team
        </GlowButton>
        <GlowButton href="#join" variant="outline">
          Join as an Expert
        </GlowButton>
      </PageHero>

      {/* For clients */}
      <section className="section">
        <div className="section-center">
          <SectionHeader tag="For Clients" title="How It Works" center />
          <div className="steps-grid">
            {STEPS.map((s, i) => (
              <div key={s.title} className={`step-card glass-card rv rv-d${i + 1}`}>
                <span className="step-number gradient-text">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-warm">
        <MudclothPattern />
        <div className="section-center">
          <SectionHeader tag="Use Cases" title="When Clients Call on Us" center />
          <div className="usecase-grid">
            {USE_CASES.map((u, i) => (
              <div key={u.title} className={`highlight-card glass-card rv rv-d${i + 1}`}>
                <h3>{u.title}</h3>
                <p>{u.description}</p>
              </div>
            ))}
          </div>
          <div className="chip-row rv">
            {SECTORS.map((s) => (
              <span key={s.slug} className="chip static">
                {s.title}
              </span>
            ))}
          </div>
          <div className="section-actions">
            <GlowButton href="/contact" arrow>
              Brief Our Team
            </GlowButton>
          </div>
        </div>
      </section>

      {/* For consultants */}
      <section className="section" id="join">
        <div className="section-center">
          <div className="expert-cta rv">
            <MudclothPattern opacity={0.08} />
            <div className="expert-cta-text">
              <span className="section-tag">For Consultants</span>
              <h2 className="section-title">Join Our Expert Network</h2>
              <p>
                Share your expertise with investors and companies building in Africa. Consultations are paid,
                flexible and fully confidential.
              </p>
              <ul className="criteria-list">
                {CRITERIA.map((c) => (
                  <li key={c.title}>
                    <strong>{c.title}.</strong> {c.description}
                  </li>
                ))}
              </ul>
            </div>
            <div className="expert-cta-actions">
              <a href={applyHref} className="glow-btn">
                Apply to Join
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Need an Expert This Week?"
        text="Brief us today and we'll come back with matched practitioner profiles."
      />
    </>
  );
}
