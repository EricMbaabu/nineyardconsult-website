import { AnimatedOrbs } from "@/components/svg/AnimatedOrbs";
import { KentePattern } from "@/components/svg/KentePattern";

interface PageHeroProps {
  tag: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  accent?: string;
  children?: React.ReactNode;
}

/** Hero band used at the top of every inner page. */
export function PageHero({ tag, title, description, image, imageAlt, accent, children }: PageHeroProps) {
  const style: Record<string, string> = {};
  if (accent) style["--accent"] = accent;
  if (image) {
    style.backgroundImage = `linear-gradient(to bottom, rgba(14,17,23,0.82) 0%, rgba(14,17,23,0.65) 45%, rgba(14,17,23,1) 100%), url('${image}')`;
  }
  return (
    <section
      className={`page-hero photo-bg${accent ? " has-accent" : ""}`}
      style={style as React.CSSProperties}
      role={image ? "img" : undefined}
      aria-label={image && imageAlt ? imageAlt : undefined}
    >
      <KentePattern />
      <AnimatedOrbs />
      <div className="section-center page-hero-inner">
        <span className="page-hero-tag">{tag}</span>
        <h1>{title}</h1>
        {description && <p className="page-hero-desc">{description}</p>}
        {children && <div className="page-hero-actions">{children}</div>}
      </div>
    </section>
  );
}
