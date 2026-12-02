"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CERTIFICATES } from "@/lib/company";
import { SECTORS } from "@/lib/site";

// One-click Pre-Qual Pack: the round button beside the chat button downloads the full pack at
// once and opens a panel listing what is in it. Picking a sector there is optional and
// downloads a second file with that sector's passports.

type Status = "idle" | "working" | "done" | "error";
export const PANEL_EVENT = "gc:panel-open";
/** Dispatch this window event to start the pack download and open the panel (used by the intro). */
export const OPEN_PREQUAL_EVENT = "gc:open-prequal";

const ON_REQUEST = ["SBU and SKK certificates", "Audited financial statements", "HSE statistics", "Handover documents and references (NDA)"];

async function download(query: string, fallbackName: string) {
  const res = await fetch(`/api/prequal-pack/${query}`);
  if (!res.ok) throw new Error(String(res.status));
  const blob = await res.blob();
  const name = res.headers.get("Content-Disposition")?.match(/filename="([^"]+)"/)?.[1] ?? fallbackName;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return { name, count: Number(res.headers.get("X-Passport-Count") ?? 0) };
}

export default function PrequalWidget() {
  const [open, setOpen] = useState(false);
  const [pack, setPack] = useState<{ status: Status; name?: string; count?: number }>({ status: "idle" });
  const [sectorStatus, setSectorStatus] = useState<Record<string, Status>>({});
  const [sectorCount, setSectorCount] = useState<Record<string, number>>({});

  // Close when the chat panel opens, so the two never overlap
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "prequal") setOpen(false);
    };
    window.addEventListener(PANEL_EVENT, onOther);
    return () => window.removeEventListener(PANEL_EVENT, onOther);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const getPack = async () => {
    setPack({ status: "working" });
    try {
      const { name, count } = await download("", "Green-Cold-PreQual-Pack.pdf");
      setPack({ status: "done", name, count });
    } catch {
      setPack({ status: "error" });
    }
  };

  const onButton = () => {
    window.dispatchEvent(new CustomEvent(PANEL_EVENT, { detail: "prequal" }));
    setOpen(true);
    if (pack.status !== "working") getPack(); // the one click: download starts straight away
  };

  // Same as pressing the round button, when another component asks for it
  const onButtonRef = useRef(onButton);
  onButtonRef.current = onButton;
  useEffect(() => {
    const onOpen = () => onButtonRef.current();
    window.addEventListener(OPEN_PREQUAL_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PREQUAL_EVENT, onOpen);
  }, []);

  const getSector = async (slug: string) => {
    setSectorStatus((s) => ({ ...s, [slug]: "working" }));
    try {
      const { count } = await download(`?sector=${slug}&part=passports`, `Green-Cold-Project-Passports-${slug}.pdf`);
      setSectorCount((c) => ({ ...c, [slug]: count }));
      setSectorStatus((s) => ({ ...s, [slug]: "done" }));
    } catch {
      setSectorStatus((s) => ({ ...s, [slug]: "error" }));
    }
  };

  const itemIcon = pack.status === "working" ? "fa-circle-notch fa-spin" : pack.status === "done" ? "fa-check" : pack.status === "error" ? "fa-times" : "fa-file";
  const items = [
    "Company profile and contacts",
    ...CERTIFICATES.map((c) => c.title),
    pack.status === "done" ? `Project Passports (${pack.count} published)` : "Project Passports",
  ];

  return (
    <>
      {open && (
        <section className="pq-panel" role="dialog" aria-labelledby="pq-title">
          <header className="pq-head">
            <span className="pq-avatar"><i className="bi bi-award" aria-hidden="true" /></span>
            <div className="pq-head-text">
              <h2 id="pq-title">Pre-Qual Pack</h2>
              <span>
                {pack.status === "working" && "Preparing your download…"}
                {pack.status === "done" && "Downloaded"}
                {pack.status === "error" && "Download failed"}
                {pack.status === "idle" && "Company documents for tenders"}
              </span>
            </div>
            <button className="chat-icon-btn" type="button" onClick={() => setOpen(false)} aria-label="Close Pre-Qual Pack">
              <i className="fa fa-times" />
            </button>
          </header>

          <div className="pq-body">
            <ul className={`pq-items is-${pack.status}`}>
              {items.map((item) => (
                <li key={item}><i className={`fa ${itemIcon}`} aria-hidden="true" />{item}</li>
              ))}
            </ul>
            {pack.status === "done" && (
              <p className="pq-file"><i className="fa fa-file-pdf" aria-hidden="true" /> {pack.name}</p>
            )}
            {pack.status === "error" && <p className="pq-error">The pack couldn&apos;t be prepared. Try again, or contact our team.</p>}
            {(pack.status === "done" || pack.status === "error") && (
              <button className="pq-again" type="button" onClick={getPack}>
                <i className="fa fa-redo" aria-hidden="true" /> Download again
              </button>
            )}

            <div className="pq-sector">
              <h3>Passports for your sector <span>optional</span></h3>
              <div className="pq-chips">
                {SECTORS.map((s) => {
                  const st = sectorStatus[s.slug] ?? "idle";
                  return (
                    <button key={s.slug} type="button" className={`is-${st}`} onClick={() => getSector(s.slug)} disabled={st === "working"}>
                      {st === "working" && <i className="fa fa-circle-notch fa-spin" aria-hidden="true" />}
                      {st === "done" && <i className="fa fa-check" aria-hidden="true" />}
                      {s.name}
                      {st === "done" && <small>{sectorCount[s.slug] ?? 0}</small>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pq-request">
              <h3>On request</h3>
              <p>{ON_REQUEST.join(" · ")}</p>
              <Link href="/contact/" onClick={() => setOpen(false)}>Ask our team <i className="fa fa-arrow-right" aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      )}

      <button className="pq-fab" type="button" onClick={onButton} aria-label="Download the Pre-Qual Pack">
        <i className={`${pack.status === "working" ? "fa fa-circle-notch fa-spin" : "bi bi-award"}`} aria-hidden="true" />
        <span className="chat-fab-label">Pre-Qual Pack</span>
      </button>
    </>
  );
}
