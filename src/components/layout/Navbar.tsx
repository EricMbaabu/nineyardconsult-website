"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LOGO_SRC,
  MEGA_MENU_SECTORS,
  MEGA_MENU_SERVICES,
  NAV_LINKS,
} from "@/lib/constants";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { HamburgerIcon } from "@/components/svg/HamburgerIcon";
import { CloseIcon } from "@/components/svg/CloseIcon";
import { ChevronDownIcon } from "@/components/svg/ChevronDownIcon";

type MenuKey = "services" | "sectors";

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MenuKey | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close everything on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }, [pathname]);

  // Escape closes menus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openWithHover = (key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const closeWithDelay = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  const isActive = (href: string, key?: MenuKey) => {
    if (key === "sectors") return pathname.startsWith("/sectors");
    if (key === "services") return pathname.startsWith("/services");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="navbar">
      <Link href="/" className="nav-brand" aria-label="Nineyard Consult — Home">
        <Image src={LOGO_SRC} alt="Nineyard Consult" width={600} height={200} className="nav-brand-img" priority />
      </Link>

      <nav className="nav-links" aria-label="Primary">
        {NAV_LINKS.map((link) =>
          link.megaMenu ? (
            <div
              key={link.label}
              className={`nav-item has-mega${openMenu === link.megaMenu ? " open" : ""}`}
              onMouseEnter={() => openWithHover(link.megaMenu!)}
              onMouseLeave={closeWithDelay}
            >
              <button
                type="button"
                className={`nav-link${isActive(link.href, link.megaMenu) ? " active" : ""}`}
                aria-expanded={openMenu === link.megaMenu}
                aria-controls={`mega-${link.megaMenu}`}
                onClick={() => setOpenMenu((cur) => (cur === link.megaMenu ? null : link.megaMenu!))}
              >
                {link.label}
                <ChevronDownIcon />
              </button>
              <MegaMenu
                type={link.megaMenu}
                id={`mega-${link.megaMenu}`}
                open={openMenu === link.megaMenu}
                onNavigate={() => setOpenMenu(null)}
              />
            </div>
          ) : (
            <div key={link.label} className="nav-item">
              <Link href={link.href} className={`nav-link${isActive(link.href) ? " active" : ""}`}>
                {link.label}
              </Link>
            </div>
          )
        )}
        <Link href="/contact" className="nav-cta">
          Contact
        </Link>
      </nav>

      <button
        type="button"
        className="mob-btn"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav"
      >
        {mobileOpen ? <CloseIcon /> : <HamburgerIcon />}
      </button>

      <div id="mobile-nav" className={`mob-nav${mobileOpen ? " open" : ""}`}>
        {NAV_LINKS.map((link) => {
          if (!link.megaMenu) {
            return (
              <Link key={link.label} href={link.href} className="mob-link">
                {link.label}
              </Link>
            );
          }
          const key = link.megaMenu;
          const items =
            key === "services"
              ? [{ label: "All Services", href: "/services" }, ...MEGA_MENU_SERVICES]
              : MEGA_MENU_SECTORS;
          return (
            <div key={link.label} className={`mob-group${mobileGroup === key ? " open" : ""}`}>
              <button
                type="button"
                className="mob-link"
                aria-expanded={mobileGroup === key}
                onClick={() => setMobileGroup((cur) => (cur === key ? null : key))}
              >
                {link.label}
                <ChevronDownIcon />
              </button>
              <div className="mob-sub">
                {items.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
        <Link href="/contact" className="glow-btn mob-cta">
          Contact Us
        </Link>
      </div>
    </header>
  );
}
