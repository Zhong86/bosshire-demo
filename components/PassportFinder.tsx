"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Passport } from "@/lib/passports";
import { DISCLOSURE, sectorIcon } from "@/lib/site";
import { keyFact } from "./PassportField";

/** Search box + sector chips + passport cards. The filtered view is kept in the URL so it can be shared. */
export default function PassportFinder({ passports, filters }: { passports: Passport[]; filters: [string, string][] }) {
  const [sector, setSector] = useState("all");
  const [query, setQuery] = useState("");

  // Read ?sector= and ?q= on first load (shared links)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSector(params.get("sector") ?? "all");
    setQuery(params.get("q") ?? "");
  }, []);

  useEffect(() => {
    const p = new URLSearchParams();
    if (sector !== "all") p.set("sector", sector);
    if (query.trim()) p.set("q", query.trim());
    const qs = p.toString();
    window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : ""));
  }, [sector, query]);

  const shown = useMemo(() => {
    const term = query.trim().toLowerCase();
    return passports.filter((p) => {
      if (sector !== "all" && p.sector !== sector) return false;
      if (!term) return true;
      const text = [p.id, `#${p.id}`, p.title, p.summary, p.sectorName, p.keywords, ...p.fields.map((f) => f.text ?? ""), ...p.fields.flatMap((f) => f.info?.map((i) => i.value ?? "") ?? [])]
        .join(" ")
        .toLowerCase();
      return text.includes(term);
    });
  }, [passports, sector, query]);

  return (
    <>
      <div className="finder">
        <label className="search">
          <i className="fa fa-search" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search passports"
            placeholder="Search by system, sector, capacity or entry number (e.g. chilled water, N+1, DC-04)"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="chips" role="group" aria-label="Filter by sector">
          {filters.map(([slug, name]) => (
            <button key={slug} className="chip" type="button" aria-pressed={sector === slug} onClick={() => setSector(slug)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="result-count" aria-live="polite">{shown.length} of {passports.length} passports</p>
      <div className="passport-grid">
        {shown.map((p) => (
          <Link key={p.id} className="passport-card" href={`/credentials/${p.id.toLowerCase()}/`}>
            <div className="card-top">
              <span className="pid">Entry #{p.id}</span>
              <span className="tag"><i className={`fa ${sectorIcon(p.sector)}`} /> {p.sectorName}</span>
            </div>
            <h3>{p.title}</h3>
            <ul className="mini">
              {p.fields.slice(1, 3).map((f) => (
                <li key={f.label}><span>{f.label}</span><strong>{keyFact(f) ?? "TBC"}</strong></li>
              ))}
            </ul>
            <div className="card-foot">
              <span className="card-more">View <i className="fa fa-arrow-right" /></span>
            </div>
          </Link>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="empty">
          No passport matches that search. The full reference list is available under NDA:{" "}
          <Link href="/contact/#pre-qual">request it here</Link>.
        </p>
      )}
    </>
  );
}

export function DisclosureTags({ passport }: { passport: Passport }) {
  const d = DISCLOSURE[passport.disclosure];
  return (
    <>
      <span className={`tag ${d.cls}`}>{d.label}</span>
      {passport.sample && <span className="tag tag-sample">Example · not published</span>}
    </>
  );
}
