import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SECTOR_ICONS, SECTORS } from "@/lib/site";

export default function Home() {
  return (
    <>
      <PageHeader title="Bringing Technology, Building Trust." crumbs={[["Home", "/"]]} label="Innovation Builds Future" minHeight={440}>
        <p className="lede" style={{ color: "#fff" }}>
          HVAC, chilled-water, cleanroom, refrigeration and electrical systems for data centres, pharmaceutical, food and
          industrial plants across Indonesia, with our own panel and ducting factory in Karawang.
        </p>
        <p><Link className="btn btn-green btn-lg" href="/projects/">Project Passports</Link></p>
      </PageHeader>
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Sectors</h6>
            <h2>Find evidence for your sector</h2>
          </div>
          <div className="tile-grid">
            {SECTORS.map((s) => (
              <Link key={s.slug} className="tile" href={`/sectors/${s.slug}/`}>
                <i className={`fa ${SECTOR_ICONS[s.slug]} tile-icon`} aria-hidden="true" />
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
