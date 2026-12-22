import { GlowButton } from "@/components/ui/GlowButton";
import { MudclothPattern } from "@/components/svg/MudclothPattern";

export function ExpertNetworkCTA() {
  return (
    <section className="section">
      <div className="section-center">
        <div className="expert-cta rv">
          <MudclothPattern opacity={0.08} />
          <div className="expert-cta-text">
            <span className="section-tag">Expert Network</span>
            <h2 className="section-title">Access Africa&apos;s Leading Practitioners</h2>
            <p>
              Need to test an investment thesis, size a market or understand a regulator? We connect you with
              vetted operators, distributors and former officials across African markets &mdash; often within
              days.
            </p>
          </div>
          <div className="expert-cta-actions">
            <GlowButton href="/contact" arrow>
              Brief Us
            </GlowButton>
            <GlowButton href="/expert-network" variant="outline">
              How It Works
            </GlowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
