"use client";

import { useState } from "react";

/** Permanent-link box with a copy button, plus print. */
export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the URL stays selectable in the input */
    }
  };
  return (
    <div className="permalink">
      <input type="text" value={url} readOnly aria-label="Permanent link" onFocus={(e) => e.target.select()} />
      <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}

export function PrintButton() {
  return (
    <button className="btn btn-outline btn-block" type="button" onClick={() => window.print()}>
      <i className="fa fa-print" /> Print / save as PDF
    </button>
  );
}
