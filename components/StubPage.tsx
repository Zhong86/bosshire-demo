import Link from "next/link";
import PageHeader, { type Crumb } from "./PageHeader";

/** Placeholder page so every navbar link resolves; content comes in a later phase. */
export default function StubPage({
  eyebrow,
  title,
  lede,
  crumbs,
  id,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  crumbs: Crumb[];
  id?: string;
}) {
  return (
    <>
      <PageHeader title={title} crumbs={crumbs} />
      <section className="section" id={id}>
        <div className="container">
          <div className="section-head">
            <h6 className="eyebrow">{eyebrow}</h6>
            <h2>{title}</h2>
            <p className="lede">{lede}</p>
          </div>
          <div className="note" style={{ marginBottom: 40 }}><p>Full page content is in preparation.</p></div>
          <p><Link className="btn btn-green" href="/projects/">Browse Project Passports <i className="fa fa-arrow-right" /></Link></p>
        </div>
      </section>
    </>
  );
}
