import Link from "next/link";
import { MEGA_MENU_SECTORS, MEGA_MENU_SERVICES } from "@/lib/constants";

interface MegaMenuProps {
  type: "services" | "sectors";
  id: string;
  open: boolean;
  onNavigate: () => void;
}

export function MegaMenu({ type, id, open, onNavigate }: MegaMenuProps) {
  return (
    <div id={id} className={`mega-menu${open ? " open" : ""}`}>
      <div className="mega-menu-inner">
        {type === "services" ? (
          <>
            <div className="mega-menu-intro">
              <span className="section-tag">What We Do</span>
              <p>Five integrated service lines to help you enter, compete and grow across Africa.</p>
              <Link href="/services" className="text-link" onClick={onNavigate}>
                All Services &rarr;
              </Link>
            </div>
            <div className="mega-services">
              {MEGA_MENU_SERVICES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="mega-service"
                  style={{ "--accent": item.color } as React.CSSProperties}
                  onClick={onNavigate}
                >
                  <span className="mega-service-number">{item.number}</span>
                  <span className="mega-service-label">{item.label}</span>
                  <span className="mega-service-desc">{item.description}</span>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mega-menu-intro">
              <span className="section-tag">Where We Operate</span>
              <p>Deep sector expertise across Africa&apos;s fastest-growing industries.</p>
            </div>
            <div className="mega-sectors">
              {MEGA_MENU_SECTORS.map((item) => (
                <Link key={item.href} href={item.href} className="mega-sector" onClick={onNavigate}>
                  {item.label}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
