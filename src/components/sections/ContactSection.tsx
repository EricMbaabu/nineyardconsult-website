import { CONTACT_INFO } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/ui/ContactForm";

interface ContactSectionProps {
  showHeader?: boolean;
  defaultService?: string;
  children?: React.ReactNode;
}

export function ContactSection({ showHeader = true, defaultService, children }: ContactSectionProps) {
  return (
    <section className="section" id="contact">
      <div className="section-center">
        {showHeader && (
          <SectionHeader
            tag="Get In Touch"
            title="Start the Conversation"
            lead="Tell us about your market, objectives and timeline. We respond to every inquiry within two business days."
          />
        )}
        <div className="contact-grid">
          <div className="contact-form-card glass-card rv">
            <ContactForm defaultService={defaultService} />
          </div>
          <aside className="contact-info rv rv-d1">
            <div className="contact-item">
              <span className="contact-label">Email</span>
              <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone</span>
              {CONTACT_INFO.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>
                  {phone}
                </a>
              ))}
            </div>
            <div className="contact-item">
              <span className="contact-label">Office</span>
              <span>{CONTACT_INFO.address}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">LinkedIn</span>
              <a href={CONTACT_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer">
                {CONTACT_INFO.linkedin}
              </a>
            </div>
            {children}
          </aside>
        </div>
      </div>
    </section>
  );
}
