import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { APPROACH_STEPS, CONTACT_INFO, FOUNDER, LOGO_SRC, VALUES } from "@/lib/constants";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABand } from "@/components/sections/CTABand";
import { MudclothPattern } from "@/components/svg/MudclothPattern";

/** Founder portrait. Drop the file at public/images/team/eric-kinoti.jpg; the logo shows until it exists. */
const FOUNDER_PHOTO = "/images/team/eric-kinoti.jpg";
const hasFounderPhoto = fs.existsSync(path.join(process.cwd(), "public", FOUNDER_PHOTO));

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Nineyard Consult is a Nairobi-headquartered, pan-African strategy and business development consultancy — BCG-calibre thinking at boutique scale.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        tag="About Nineyard"
        title={
          <>
            Nairobi Roots. <span className="gradient-text">Pan-African Reach.</span>
          </>
        }
        description="A boutique consultancy helping companies enter, compete and grow across Africa's most dynamic markets."
        image="/images/hero/nairobi-night.jpg"
      />

      {/* Our story */}
      <section className="section">
        <div className="section-center overview-grid">
          <div className="rv">
            <span className="section-tag">Our Story</span>
            <h2 className="section-title">Closing the Gap Between Ambition and Execution</h2>
          </div>
          <div className="prose rv rv-d1">
            <p>
              Africa is home to some of the world&apos;s fastest-growing markets, yet many companies struggle to
              turn interest into results. Global consultancies are often too expensive or too distant from the
              realities on the ground; local providers can lack the strategic depth and international
              perspective clients need.
            </p>
            <p>
              Nineyard Consult was founded in Nairobi in 2019 to fill that gap. We combine rigorous, structured thinking
              with deep local relationships &mdash; and we stay with clients from strategy through to execution.
            </p>
            <p>
              Today we support manufacturers, investors, development partners and African businesses across
              market entry, market intelligence, procurement and in-market execution.
            </p>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section section-warm">
        <div className="section-center founder-grid">
          <div className={`founder-visual rv${hasFounderPhoto ? " has-photo" : ""}`}>
            {hasFounderPhoto ? (
              <Image
                src={FOUNDER_PHOTO}
                alt={`${FOUNDER.name}, ${FOUNDER.role}`}
                width={800}
                height={1000}
                className="founder-photo"
              />
            ) : (
              <>
                <MudclothPattern opacity={0.1} />
                <Image src={LOGO_SRC} alt="Nineyard Consult" width={600} height={200} className="founder-logo" />
              </>
            )}
          </div>
          <div className="rv rv-d1">
            <span className="section-tag">Leadership</span>
            <h2 className="section-title">{FOUNDER.name}</h2>
            <p className="founder-role">{FOUNDER.role}</p>
            <div className="prose">
              {FOUNDER.bio.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>

            <h3 className="founder-subhead">Career Highlights</h3>
            <ul className="founder-roles">
              {FOUNDER.roles.map((r) => (
                <li key={r.org}>
                  <strong>{r.org}</strong>
                  <span>{r.title}</span>
                </li>
              ))}
            </ul>

            <h3 className="founder-subhead">Regional Experience</h3>
            <div className="founder-markets">
              {FOUNDER.markets.map((m) => (
                <span key={m} className="reach-tag">
                  {m}
                </span>
              ))}
            </div>

            <div className="founder-facts">
              <p>
                <span className="contact-label">Education</span>
                {FOUNDER.education}
              </p>
              <p>
                <span className="contact-label">Ventures</span>
                {FOUNDER.ventures}
              </p>
            </div>

            <a href={CONTACT_INFO.linkedinUrl} className="text-link" target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section">
        <div className="section-center">
          <SectionHeader tag="Our Approach" title="Study. Design. Implement. Monitor." center />
          <div className="approach-grid">
            {APPROACH_STEPS.map((s, i) => (
              <div key={s.number} className={`step-card glass-card rv rv-d${i + 1}`}>
                <span className="step-number gradient-text">{String(s.number).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultant network */}
      <section className="section section-warm">
        <div className="section-center overview-grid">
          <div className="rv">
            <span className="section-tag">Consultant Network</span>
            <h2 className="section-title">The Right Team for Every Mandate</h2>
          </div>
          <div className="prose rv rv-d1">
            <p>
              Rather than carrying a large fixed team, we work through a curated pool of senior consultants and
              sector specialists across Africa. Each engagement is staffed with the people best placed to
              deliver it &mdash; by sector, market and capability.
            </p>
            <p>
              This model gives clients senior attention and genuine local expertise, without the overhead of a
              large firm. It also powers our expert network, connecting clients with practitioners for
              on-demand consultations.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="section-center">
          <SectionHeader tag="Our Values" title="What Guides Us" center />
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div key={v.title} className={`value-card glass-card rv rv-d${(i % 4) + 1}`}>
                <span className="value-icon" aria-hidden="true">
                  {v.icon}
                </span>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
