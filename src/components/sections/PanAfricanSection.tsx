import { PAN_AFRICAN_FEATURES, REACH_TAGS } from "@/lib/constants";
import { AfricaMapDetailed } from "@/components/svg/AfricaMapDetailed";
import { KentePattern } from "@/components/svg/KentePattern";

export function PanAfricanSection() {
  return (
    <section className="section section-warm" id="reach">
      <div className="section-center">
        <div className="reach-grid">
          <div
            className="reach-visual photo-bg rv"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(14,17,23,0.55), rgba(14,17,23,0.8)), url('/images/sections/market-scene.jpg')",
            }}
          >
            <KentePattern />
            <AfricaMapDetailed className="reach-map" />
          </div>
          <div className="reach-text rv rv-d1">
            <span className="section-tag">Pan-African Reach</span>
            <h2 className="section-title">Local Insight. Continental Scale.</h2>
            <p className="section-lead">
              Headquartered in Nairobi, we combine on-the-ground knowledge with a network of senior
              practitioners across the continent &mdash; giving clients the access and judgement to move
              with confidence.
            </p>
            <ul className="feature-list">
              {PAN_AFRICAN_FEATURES.map((f) => (
                <li key={f.title}>
                  <span className="feature-dot" aria-hidden="true" />
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="reach-tags rv">
          {REACH_TAGS.map((t) => (
            <span key={t} className="reach-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
