"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IMG, SECTORS } from "@/lib/site";

const LINKS = [
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Project Passports" },
  { href: "/credentials/", label: "Credentials" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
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

  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="navbar">
        <nav className="nav-inner" aria-label="Main">
          <Link className="brand" href="/" aria-label="PT Green Cold home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-logo" src={`${IMG}/logo/transparan.png`} alt="PT Green Cold" />
          </Link>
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
                  <li className="dropdown-foot">
                    <Link href="/projects/">See all Project Passports <i className="fa fa-arrow-right" /></Link>
                  </li>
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
