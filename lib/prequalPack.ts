// Builds the Pre-Qual Pack PDF: a cover page with company details and contents, one page per
// published certificate, then the Project Passports (all sectors, or one sector).
// Example/template passports are never included: the pack goes into real tender files.
import { PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage } from "pdf-lib";
import { CERTIFICATES } from "./company";
import { DISCLOSURE_LABEL, getPassports, type Passport } from "./passports";
import { DOMAIN, EMAIL, EMAIL_PIK, IMG, PHONE_DISPLAY, SECTORS } from "./site";

const GREEN = rgb(3 / 255, 147 / 255, 62 / 255);
const INDIGO = rgb(47 / 255, 49 / 255, 146 / 255);
const DARK = rgb(6 / 255, 3 / 255, 21 / 255);
const MUTED = rgb(0.42, 0.46, 0.49);
const A4: [number, number] = [595.28, 841.89];
const MARGIN = 56;

// Documents a tender team may ask for that are sent on request, not published in the pack
export const ON_REQUEST = [
  "Company deed and Ministry of Law approval",
  "Construction business certificate (SBU) and staff competency certificates (SKK)",
  "Audited financial statements, tax compliance and bank reference",
  "HSE policy and safety statistics",
  "Handover documents and client references, under NDA",
];

export type PackPart = "full" | "passports";

export async function buildPrequalPack(sectorSlug: string | null, part: PackPart) {
  const sector = SECTORS.find((s) => s.slug === sectorSlug) ?? null;
  const passports = (await getPassports()).filter((p) => !p.sample && (!sector || p.sector === sector.slug));

  const pdf = await PDFDocument.create();
  pdf.setTitle(`PT. Green Cold Pre-Qualification Pack${sector ? ` - ${sector.name}` : ""}`);
  pdf.setAuthor("PT. Green Cold");
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const w = new Writer(pdf, font, bold);

  if (part === "full") {
    w.cover(sector?.name ?? null, passports.length);
    for (const cert of CERTIFICATES) await w.certificate(cert.title, `${IMG}/${cert.img}`);
  }
  w.passports(passports, sector?.name ?? null);
  return { bytes: await pdf.save(), count: passports.length };
}

/** Keeps text inside the PDF standard font's character set (WinAnsi). */
function safe(text: string, font: PDFFont) {
  const map: Record<string, string> = { "≈": "~", "−": "-", "→": "->", "✓": "", "⁺": "+" };
  let out = "";
  for (const ch of text) {
    const c = map[ch] ?? ch;
    try {
      font.encodeText(c);
      out += c;
    } catch {
      out += "?";
    }
  }
  return out;
}

class Writer {
  private page!: PDFPage;
  private y = 0;
  constructor(private pdf: PDFDocument, private font: PDFFont, private bold: PDFFont) {}

  private newPage() {
    this.page = this.pdf.addPage(A4);
    this.y = A4[1] - MARGIN;
    this.page.drawRectangle({ x: 0, y: A4[1] - 8, width: A4[0], height: 8, color: GREEN });
    this.page.drawText("PT. Green Cold  |  Pre-Qualification Pack", { x: MARGIN, y: 28, size: 8, font: this.font, color: MUTED });
    this.page.drawText(DOMAIN.replace("https://", ""), { x: A4[0] - MARGIN - 110, y: 28, size: 8, font: this.font, color: MUTED });
  }

  private ensure(space: number) {
    if (this.y - space < MARGIN) this.newPage();
  }

  private text(str: string, size = 10.5, opts: { bold?: boolean; color?: ReturnType<typeof rgb>; gap?: number; indent?: number } = {}) {
    const f = opts.bold ? this.bold : this.font;
    const width = A4[0] - MARGIN * 2 - (opts.indent ?? 0);
    const words = safe(str, f).split(/\s+/);
    let line = "";
    const lines: string[] = [];
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (f.widthOfTextAtSize(next, size) > width && line) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
    for (const l of lines) {
      this.ensure(size + 4);
      this.y -= size + 3;
      this.page.drawText(l, { x: MARGIN + (opts.indent ?? 0), y: this.y, size, font: f, color: opts.color ?? DARK });
    }
    this.y -= opts.gap ?? 6;
  }

  private row(label: string, value: string) {
    const labelW = 130;
    const before = this.y;
    this.ensure(18);
    this.page.drawText(safe(label, this.bold), { x: MARGIN, y: this.y - 13.5, size: 9.5, font: this.bold, color: MUTED });
    this.text(value, 10, { indent: labelW, gap: 4 });
    if (this.y === before) this.y -= 14;
  }

  cover(sectorName: string | null, passportCount: number) {
    this.newPage();
    this.y -= 40;
    this.text("PRE-QUALIFICATION PACK", 11, { bold: true, color: INDIGO, gap: 4 });
    this.text("PT. Green Cold", 34, { bold: true, gap: 4 });
    this.text("Mechanical and electrical engineering contractor  |  Indonesia", 13, { color: MUTED, gap: 24 });
    if (sectorName) this.text(`Prepared for: ${sectorName}`, 12, { bold: true, color: GREEN, gap: 18 });

    this.text("Company", 14, { bold: true, color: INDIGO, gap: 8 });
    this.row("Established", "2011 in Indonesia (group founded in Xiamen, 1996)");
    this.row("Tax ID (NPWP)", "31.290.594.6-413.000");
    this.row("Factory", "KIIC Lot V No. 8A, Margakaya, Teluk Jambe Barat, Karawang, West Java");
    this.row("Office", "7th Floor, Gold Coast Office, Liberty Tower, PIK, Jakarta");
    this.row("Services", "HVAC and chilled water, cleanroom systems, refrigeration and cold storage, electrical and plumbing, central monitoring, factory-made sandwich panels and ducting");
    this.row("Contact", `${PHONE_DISPLAY}  |  ${EMAIL}  |  ${EMAIL_PIK}`);
    this.y -= 14;

    this.text("In this pack", 14, { bold: true, color: INDIGO, gap: 8 });
    for (const c of CERTIFICATES) this.text(`-  ${c.title}`, 10.5, { indent: 6, gap: 2 });
    this.text(`-  Project Passports: ${passportCount} published${sectorName ? ` for ${sectorName}` : ""}`, 10.5, { indent: 6, gap: 14 });

    this.text("Available on request", 14, { bold: true, color: INDIGO, gap: 8 });
    for (const item of ON_REQUEST) this.text(`-  ${item}`, 10.5, { indent: 6, gap: 2 });
    this.y -= 10;
    this.text(`Request these from ${EMAIL} or WhatsApp ${PHONE_DISPLAY}.`, 10, { color: MUTED });
  }

  async certificate(title: string, url: string) {
    this.newPage();
    this.text(title, 18, { bold: true, gap: 14 });
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      const bytes = new Uint8Array(await res.arrayBuffer());
      const isPng = bytes[0] === 0x89 && bytes[1] === 0x50;
      const img = isPng ? await this.pdf.embedPng(bytes) : await this.pdf.embedJpg(bytes);
      const maxW = A4[0] - MARGIN * 2;
      const maxH = this.y - MARGIN - 20;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const iw = img.width * scale;
      const ih = img.height * scale;
      this.page.drawImage(img, { x: MARGIN + (maxW - iw) / 2, y: this.y - ih, width: iw, height: ih });
      this.y -= ih + 10;
    } catch {
      this.text("This certificate could not be attached. Request a copy from our team.", 11, { color: MUTED });
    }
  }

  passports(list: Passport[], sectorName: string | null) {
    this.newPage();
    this.text("PROJECT PASSPORTS", 11, { bold: true, color: INDIGO, gap: 4 });
    this.text(sectorName ? `Completed projects: ${sectorName}` : "Completed projects", 22, { bold: true, gap: 6 });
    this.text(
      "Each passport is a completed, approved project record. Anonymised passports omit the client; the full reference list is available under NDA.",
      10,
      { color: MUTED, gap: 16 },
    );
    if (!list.length) {
      this.text(
        `No passports are published${sectorName ? ` for ${sectorName}` : ""} yet. Comparable references are available under NDA: ${EMAIL}.`,
        11,
      );
      return;
    }
    for (const p of list) {
      this.ensure(140);
      this.page.drawRectangle({ x: MARGIN, y: this.y - 2, width: A4[0] - MARGIN * 2, height: 1, color: rgb(0.9, 0.9, 0.9) });
      this.y -= 10;
      this.text(`Entry #${p.id}  |  ${p.sectorName}${p.completed ? `  |  Completed ${p.completed}` : ""}`, 9.5, { bold: true, color: GREEN, gap: 2 });
      this.text(p.title, 14, { bold: true, gap: 6 });
      for (const f of p.fields) {
        const parts: string[] = [];
        if (f.text) parts.push(f.text);
        const figs = (f.figures ?? []).filter((x) => x.value).map((x) => `${x.value}${x.unit ? ` ${x.unit}` : ""}${x.label ? ` (${x.label})` : ""}`);
        if (figs.length) parts.push(figs.join("; "));
        if (f.bar?.length) parts.push(`${f.bar.length} ${f.bar.unit ?? ""}`.trim());
        for (const i of f.info ?? []) if (i.value && i.label !== "Disclosure level") parts.push(`${i.label}: ${i.value}`);
        if (parts.length) this.row(f.label, parts.join("  |  "));
      }
      this.row("Disclosure", DISCLOSURE_LABEL[p.disclosure]);
      this.row("Online", `${DOMAIN}/credentials/${p.id.toLowerCase()}/`);
      this.y -= 10;
    }
  }
}
