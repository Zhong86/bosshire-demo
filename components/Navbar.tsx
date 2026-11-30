"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IMG, SECTORS, SITE_IS_DEMO } from "@/lib/site";

const LINKS = [
  { href: "/services/", label: "Services" },
  { href: "/credentials/", label: "Credentials" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  // As on the live site: transparent over the dark page header, white once scrolled or hovered
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const sectorsRef = useRef<HTMLLIElement>(null);

  // Close menus on navigation, outside click and Escape
  useEffect(() => {
    setMenuOpen(false);
    setSectorsOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (sectorsRef.current && !sectorsRef.current.contains(e.target as Node)) setSectorsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSectorsOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || hovered || menuOpen || sectorsOpen;
  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header
        className={`navbar${solid ? " is-solid" : ""}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <nav className="nav-inner" aria-label="Main">
          <Link className="brand" href="/" aria-label="PT Green Cold home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-logo" src={`${IMG}/logo/transparan.png`} alt="PT Green Cold" />
          </Link>
          {SITE_IS_DEMO && (
            <span className="demo-flag" title="Demo website: projects, page text and the chat assistant are sample content.">
              <i className="fa fa-flask" aria-hidden="true" /> Demo
            </span>
          )}
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav-panel"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <i className="fa fa-bars" />
          </button>
          <div className={`nav-panel${menuOpen ? " is-open" : ""}`} id="nav-panel">
            <ul className="nav-menu">
              <li>
                <Link className="nav-link" href="/" aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
              </li>
              <li ref={sectorsRef}>
                <button
                  className={`nav-trigger${pathname.startsWith("/sectors/") ? " is-current" : ""}`}
                  type="button"
                  aria-expanded={sectorsOpen}
                  onClick={() => setSectorsOpen((o) => !o)}
                >
                  Sectors <i className="fa fa-chevron-down" aria-hidden="true" />
                </button>
                <ul className="dropdown">
                  {SECTORS.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/sectors/${s.slug}/`}>
                        <strong>{s.name}</strong>
                        <span>{s.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link className="nav-link" href={l.href} aria-current={isCurrent(l.href) ? "page" : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="nav-btn" href="/contact/#pre-qual">
              Pre-Qual Pack <i className="fa fa-arrow-right" />
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
