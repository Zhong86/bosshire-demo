/* eslint-disable @next/next/no-img-element */
import type { Bar, Field, Figure, InfoRow } from "@/lib/passports";

/**
 * One Project Passport field. Every field uses the same layout; the visuals appear from
 * whichever optional keys the field has (figures, bar, info, tags, photos, image).
 */
export default function PassportField({ field, children }: { field: Field; children?: React.ReactNode }) {
  return (
    <section className="pp-field">
      <h2 className="pp-label">{field.label}</h2>
      <div className="pp-body">
        {field.text && <p className="pp-text">{field.text}</p>}
        {field.figures?.length ? <Figures items={field.figures} /> : null}
        {field.bar && <BarView bar={field.bar} />}
        {field.info?.length ? <InfoTable rows={field.info} /> : null}
        {field.tags?.length ? (
          <ul className="f-tags">{field.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        ) : null}
        {field.photos?.length ? (
          <div className="f-photos">
            {field.photos.map((src) => (
              <a key={src} href={src} target="_blank" rel="noopener noreferrer"><img src={src} alt="Site photo" loading="lazy" /></a>
            ))}
          </div>
        ) : null}
        {field.image && (
          <figure className="f-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={field.image.src} alt={field.image.caption ?? ""} loading="lazy" />
            {field.image.caption && <figcaption>{field.image.caption}</figcaption>}
          </figure>
        )}
      </div>
      {children}
    </section>
  );
}

function Figures({ items }: { items: Figure[] }) {
  return (
    <div className="f-figures">
      {items.map((f, i) => {
        const empty = f.value === null;
        return (
          <div key={i} className={`f-figure${empty ? " is-empty" : ""}`}>
            <span className="f-value">
              {empty ? "TBC" : f.value}
              {f.unit && !empty && <span className="f-unit"> {f.unit}</span>}
            </span>
            {f.label && <span className="f-label">{f.label}</span>}
          </div>
        );
      })}
    </div>
  );
}

function BarView({ bar }: { bar: Bar }) {
  const ends = (
    <div className="f-bar-ends"><span>{bar.start ?? ""}</span><span>{bar.end ?? ""}</span></div>
  );
  const note = bar.note ? <p className="f-bar-note">{bar.note}</p> : null;
  if (!bar.length) {
    return (
      <div className="f-bar is-empty">
        {ends}
        <div className="f-bar-track"><span>Duration to be confirmed</span></div>
        {note}
      </div>
    );
  }
  const n = bar.length;
  return (
    <div className="f-bar">
      {ends}
      <div className="f-bar-track" style={{ ["--n" as string]: n }} role="img" aria-label={`${n} ${bar.unit ?? ""}`}>
        {Array.from({ length: n }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}
      </div>
      <div className="f-bar-scale"><span>1</span><span>{n} {bar.unit ?? ""}</span></div>
      {note}
    </div>
  );
}

function InfoTable({ rows }: { rows: InfoRow[] }) {
  return (
    <dl className="f-info">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Short version of a field for library cards: its first figure, else its bar length. */
export function keyFact(field: Field): string | null {
  const f = field.figures?.[0];
  if (f) return f.value === null ? null : `${f.value} ${f.unit ?? ""}`.trim();
  if (field.bar?.length) return `${field.bar.length} ${field.bar.unit ?? ""}`.trim();
  return null;
}
