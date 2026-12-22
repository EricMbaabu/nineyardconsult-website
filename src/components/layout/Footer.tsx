import Link from "next/link";
import Image from "next/image";
import { CONTACT_INFO, FOOTER_QUICK_LINKS, LOGO_SRC, SERVICE_PILLARS } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="afro-border" />
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src={LOGO_SRC} alt="Nineyard Consult" width={600} height={200} className="footer-logo" />
          <p className="footer-tagline">Africa&apos;s Growth. Your Competitive Edge.</p>
          <p className="footer-blurb">
            Pan-African strategy, market intelligence and business development &mdash; with Nairobi roots.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {FOOTER_QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {SERVICE_PILLARS.map((p) => (
              <li key={p.slug}>
                <Link href={`/services/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            </li>
            {CONTACT_INFO.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </li>
            ))}
            <li>{CONTACT_INFO.address}</li>
          </ul>
          <a
            href={CONTACT_INFO.linkedinUrl}
            className="footer-social"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nineyard Consult on LinkedIn"
          >
            in
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {year} Nineyard Consult Group Limited. All rights reserved.
      </div>
    </footer>
  );
}
