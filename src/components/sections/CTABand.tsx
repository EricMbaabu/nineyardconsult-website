import { GlowButton } from "@/components/ui/GlowButton";

interface CTABandProps {
  title?: string;
  text?: string;
  buttonLabel?: string;
  href?: string;
}

export function CTABand({
  title = "Ready to Enter, Compete and Grow in Africa?",
  text = "Tell us about your market and objectives. We’ll come back with a clear view of how we can help.",
  buttonLabel = "Brief Our Team",
  href = "/contact",
}: CTABandProps) {
  return (
    <section
      className="cta-band photo-bg"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(14,17,23,0.85), rgba(14,17,23,0.7), rgba(14,17,23,0.9)), url('/images/sections/city-aerial.jpg')",
      }}
    >
      <div className="cta-band-inner rv">
        <h2>{title}</h2>
        <p>{text}</p>
        <GlowButton href={href} arrow>
          {buttonLabel}
        </GlowButton>
      </div>
    </section>
  );
}
