import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PassportField from "@/components/PassportField";
import type { Field } from "@/lib/passports";

// Internal reference: each optional field key rendered next to the data that makes it.
export const metadata: Metadata = { title: "Passport field reference", robots: { index: false, follow: false } };

const EXAMPLES: Field[] = [
  { label: "Text only", text: "Every field has a label and one sentence. Nothing else is required." },
  {
    label: "figures",
    text: "One or more big numbers. Any unit works; value null shows TBC.",
    figures: [
      { value: "~1,800", unit: "TR", label: "Chilled-water plant" },
      { value: "120", unit: "m²", label: "Cleanroom area" },
      { value: null, label: "Air changes per hour" },
    ],
  },
  {
    label: "bar",
    text: "A duration in any unit, with start and end labels.",
    bar: { length: 12, unit: "months", start: "Award", end: "Handover", note: "Night shifts only" },
  },
  { label: "bar (unknown)", text: "Same key with length null.", bar: { length: null, end: "Completed 2024" } },
  {
    label: "info",
    text: "A label / value table, used by Media & Confidentiality. Rows without a value are not shown.",
    info: [
      { label: "Client", value: "Example Client (Indonesia)" },
      { label: "Sign-off document", value: "Handover sign-off · copy on request" },
    ],
  },
  { label: "tags", text: "Short labels.", tags: ["AHU", "HEPA", "BMS"] },
  {
    label: "image",
    text: "Any picture or diagram file in /public, with a caption.",
    image: { src: "/assets/diagrams/cleanroom.svg", caption: "Generic pressure cascade." },
  },
];

export default function FieldReference() {
  return (
    <>
      <PageHeader
        title="Passport field reference"
        label="Internal reference"
        crumbs={[["Home", "/"], ["Credentials", "/credentials/"], ["Field reference", "/credentials/fields/"]]}
      />
      <section className="section">
        <div className="container">
          <div className="note" style={{ marginBottom: 32 }}>
            <p>
              Every passport field uses this one layout. Each one is filled from columns in the passport sheet (see SHEET-SETUP.md). This page is not linked from the site and is set to noindex.
            </p>
          </div>
          <div className="pp-sheet">
            {EXAMPLES.map((f) => (
              <PassportField key={f.label} field={f}>
                <pre className="block-code">{JSON.stringify(f, null, 1)}</pre>
              </PassportField>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
