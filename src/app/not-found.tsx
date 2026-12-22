import { PageHero } from "@/components/ui/PageHero";
import { GlowButton } from "@/components/ui/GlowButton";

export default function NotFound() {
  return (
    <PageHero
      tag="404"
      title="Page Not Found"
      description="The page you're looking for doesn't exist or has moved."
    >
      <GlowButton href="/" arrow>
        Back to Home
      </GlowButton>
      <GlowButton href="/contact" variant="outline">
        Contact Us
      </GlowButton>
    </PageHero>
  );
}
