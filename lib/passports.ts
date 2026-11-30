// Project Passports come from a Google Sheet, one row per passport (see SHEET-SETUP.md).
//
// PASSPORTS_CSV_URL (Vercel environment variable) = the published CSV link of the sheet's
// "Website" tab. Without it, the site reads data/passports.csv, which has the same columns and
// doubles as the template for the sheet.
//
// Each row becomes the same four fields (Sector, System Capacity, Schedule, Media &
// Confidentiality). Blank cells show as "to be confirmed". A row is skipped unless it has an ID
// and title, is marked Approved, belongs to one of the four sectors, and its Status is
// Completed: passports are only published for finished projects.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseCsv } from "./csv";
import { SECTORS } from "./site";

export type Figure = { value: string | null; unit?: string; label?: string };
export type Bar = { length: number | null; unit?: string; start?: string; end?: string; note?: string };
export type Field = {
  label: string;
  text?: string;
  figures?: Figure[];
  bar?: Bar;
  info?: InfoRow[];
  photos?: string[];
  tags?: string[];
  image?: { src: string; caption?: string };
};
/** One line of a label / value table. Rows without a value are left out. */
export type InfoRow = { label: string; value: string | null };
export type Passport = {
  id: string;
  title: string;
  sector: string;
  sectorName: string;
  summary: string;
  disclosure: "L0" | "L1" | "L2";
  completed: string | null;
  sample: boolean;
  keywords: string;
  fields: Field[];
};

export const PASSPORTS_TAG = "passports";
const REVALIDATE_SECONDS = 3600;
const TBC = "To be confirmed";
const COMPLETED = ["completed", "complete", "finished", "done", "handed over", "selesai"];
export const DISCLOSURE_LABEL: Record<Passport["disclosure"], string> = {
  L0: "L0 · Anonymised: capacity, sector and schedule only",
  L1: "L1 · Sector and region only",
  L2: "L2 · Client named, with permission or already public",
};

const DIAGRAM_CAPTIONS: Record<string, string> = {
  chw: "Generic chilled-water loop. Shows the system type, not the site.",
  cleanroom: "Generic pressure cascade. Shows the system type, not the plant.",
  coldroom: "Generic refrigeration loop. Shows the system type, not the plant.",
};

// Last sheet contents read by this server, used if a later read fails
let lastGood: Passport[] | null = null;

export async function getPassports(): Promise<Passport[]> {
  const url = process.env.PASSPORTS_CSV_URL;
  if (!url) return rowsToPassports(parseCsv(await readFile(path.join(process.cwd(), "data", "passports.csv"), "utf8")));

  // Cached and refreshed hourly, or sooner via /api/revalidate/. If the sheet can't be read,
  // keep the last good copy; with none, throw so Next.js keeps serving the pages it already has.
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS, tags: [PASSPORTS_TAG] } });
    if (!res.ok) throw new Error(`Passport sheet returned ${res.status}`);
    const passports = rowsToPassports(parseCsv(await res.text()));
    // An empty or broken sheet (e.g. wrong tab published) must not wipe the library
    if (passports.length === 0) throw new Error("Passport sheet has no approved rows");
    lastGood = passports;
    return passports;
  } catch (err) {
    if (lastGood) {
      console.error("Passport sheet unavailable, serving last good copy:", err);
      return lastGood;
    }
    throw err;
  }
}

export async function getPassport(id: string): Promise<Passport | undefined> {
  return (await getPassports()).find((p) => p.id.toLowerCase() === id.toLowerCase());
}

function rowsToPassports(rows: Record<string, string>[]): Passport[] {
  const seen = new Set<string>();
  const out: Passport[] = [];
  for (const row of rows) {
    const get = (col: string) => (row[col] ?? "").trim();
    const id = get("Passport ID").replace(/^#/, "").toUpperCase();
    const title = get("Title");
    // The Website tab already filters on Approved; checking again here keeps drafts off the
    // site even if the whole sheet is ever published by mistake.
    if (!id || !title || !isTrue(get("Approved")) || seen.has(id)) continue;
    if (!/^[A-Z0-9-]+$/.test(id)) continue; // IDs become URLs
    if (!COMPLETED.includes(get("Status").toLowerCase())) continue; // finished projects only
    seen.add(id);

    // Passports belong to one of the four sectors; rows with any other sector are skipped
    const sector = matchSector(get("Sector"));
    if (!sector) continue;
    const { slug, name } = sector;
    const sectorText = get("Sector text");
    const disclosure = (["L0", "L1", "L2"].includes(get("Disclosure").toUpperCase()) ? get("Disclosure").toUpperCase() : "L0") as Passport["disclosure"];

    const figures: Figure[] = [];
    for (const suffix of ["", " 2"]) {
      const value = get(`Capacity value${suffix}`);
      const label = get(`Capacity label${suffix}`);
      if (value || label) figures.push({ value: value || null, unit: get(`Capacity unit${suffix}`) || undefined, label: label || undefined });
    }
    if (!figures.length) figures.push({ value: null, label: "Capacity" });

    const duration = parseInt(get("Duration"), 10);
    const completed = get("Completion date") || null;

    const diagram = get("Diagram");
    const image = diagram
      ? {
          src: /^(https?:)?\//.test(diagram) ? diagram : `/assets/diagrams/${diagram.replace(/\.svg$/, "")}.svg`,
          caption: DIAGRAM_CAPTIONS[diagram] ?? "Generic diagram. Shows the system type, not the site.",
        }
      : undefined;

    // Media & Confidentiality: a label / value table showing only what is published. The client
    // is shown only on L2 passports; the sheet guide says to leave Client blank otherwise,
    // because the published tab is public.
    const client = disclosure === "L2" ? get("Client") || null : null;
    const photos = splitList(get("Site photos")).filter((u) => /^(https?:)?\//.test(u));
    const signOff = get("Sign-off item");
    const info: InfoRow[] = [
      { label: "Client", value: client },
      { label: "Location", value: get("Location") || null },
      { label: "Sign-off document", value: signOff ? [signOff, get("Sign-off status")].filter(Boolean).join(" · ") : null },
      { label: "Disclosure level", value: DISCLOSURE_LABEL[disclosure] },
    ].filter((r) => r.value);

    out.push({
      id,
      title,
      sector: slug,
      sectorName: name,
      summary: get("Summary") || get("Capacity text") || title,
      disclosure,
      completed,
      sample: isTrue(get("Example")),
      keywords: get("Keywords"),
      fields: [
        { label: "Sector", text: sectorText ? `${name} (${sectorText})` : name, tags: splitList(get("Sector tags")) },
        { label: "System Capacity", text: get("Capacity text") || TBC, figures, tags: splitList(get("Capacity tags")) },
        {
          label: "Schedule",
          text: get("Schedule text") || TBC,
          bar: {
            length: Number.isFinite(duration) && duration > 0 && duration <= 120 ? duration : null,
            unit: get("Duration unit") || undefined,
            start: get("Start label") || undefined,
            end: [get("End label"), completed && `completed ${completed}`].filter(Boolean).join(", ") || undefined,
            note: get("Schedule note") || undefined,
          },
        },
        { label: "Media & Confidentiality", info, photos, image },
      ],
    });
  }
  return out;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
const isTrue = (s: string) => ["true", "yes", "y", "1", "✓", "x"].includes(s.toLowerCase());
const splitList = (s: string) => s.split(/[,;]/).map((x) => x.trim()).filter(Boolean);

/** "Data Centre", "data centres", "Food" etc. map to the site's four sectors; anything else returns null. */
function matchSector(input: string): { slug: string; name: string } | null {
  const n = norm(input);
  if (!n) return null;
  const hit = SECTORS.find((s) => {
    const k = norm(s.name);
    return k.startsWith(n.slice(0, 6)) || n.startsWith(k.slice(0, 6)) || norm(s.slug) === n;
  });
  return hit ? { slug: hit.slug, name: hit.name } : null;
}
