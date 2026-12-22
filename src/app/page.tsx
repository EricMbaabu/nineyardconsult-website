import { HeroSection } from "@/components/sections/HeroSection";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SectorsSection } from "@/components/sections/SectorsSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { PanAfricanSection } from "@/components/sections/PanAfricanSection";
import { ExpertNetworkCTA } from "@/components/sections/ExpertNetworkCTA";
import { CTABand } from "@/components/sections/CTABand";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ServicesSection />
      <SectorsSection />
      <InsightsSection />
      <PanAfricanSection />
      <ExpertNetworkCTA />
      <CTABand />
      <ContactSection />
    </>
  );
}
