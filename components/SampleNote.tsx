import { CONTENT_IS_SAMPLE } from "@/lib/content";

/** Shown while lib/content.ts still holds sample text (CONTENT_IS_SAMPLE). */
export default function SampleNote() {
  if (!CONTENT_IS_SAMPLE) return null;
  return (
    <div className="note note-warn" style={{ marginBottom: 40 }}>
      <p>
        <strong>Sample content.</strong> This text fills the layout and still needs review by Green Cold engineering.
      </p>
    </div>
  );
}
