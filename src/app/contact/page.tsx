import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { REACH_TAGS } from "@/lib/constants";
import { PageHero } from "@/components/ui/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { AfricaMapDetailed } from "@/components/svg/AfricaMapDetailed";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Brief the Nineyard Consult team on your African market entry, research, procurement or in-market execution needs. Based in Nairobi, working across Africa.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        tag="Contact"
        title={
          <>
            Brief <span className="gradient-text">Our Team</span>
          </>
        }
        description="Tell us about your market, objectives and timeline. We respond to every inquiry within two business days."
        image="/images/sections/city-aerial.jpg"
      />
      <ContactSection showHeader={false}>
        <div className="contact-map">
          <AfricaMapDetailed className="contact-map-svg" />
          <div className="contact-map-caption">
            <span className="contact-label">Headquartered in Nairobi</span>
            <p>{REACH_TAGS.join(" · ")}</p>
          </div>
        </div>
      </ContactSection>
    </>
  );
}
