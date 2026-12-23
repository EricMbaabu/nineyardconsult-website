import { AfricaMapOutline } from "@/components/svg/AfricaMapOutline";
import { AnimatedOrbs } from "@/components/svg/AnimatedOrbs";
import { KentePattern } from "@/components/svg/KentePattern";
import { GlowButton } from "@/components/ui/GlowButton";

export function HeroSection() {
  return (
    <section className="hero photo-bg" role="img" aria-label="Nairobi city skyline at night — Pan-African strategy consultancy">
      <KentePattern />
      <AnimatedOrbs />
      <AfricaMapOutline className="hero-africa" />
      <div className="hero-inner">
        <span className="hero-tag">
          <span className="dot" aria-hidden="true" />
          Nairobi &middot; Pan-African
        </span>
        <h1>
          Africa&apos;s Growth.
          <br />
          <span className="gradient-text">Your Competitive Edge.</span>
        </h1>
        <p className="hero-sub">
          Pan-African strategy, market intelligence and business development. We help companies enter,
          compete and grow across Africa&apos;s most dynamic markets.
        </p>
        <div className="hero-ctas">
          <GlowButton href="/services" arrow>
            Explore Our Services
          </GlowButton>
          <GlowButton href="/contact" variant="outline">
            Brief Our Team
          </GlowButton>
        </div>
      </div>
    </section>
  );
}
