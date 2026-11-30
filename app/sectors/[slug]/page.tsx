import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { PASSPORTS } from "@/lib/passports";
import { SECTOR_SYSTEMS, SECTORS, SERVICES } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sector = SECTORS.find((s) => s.slug === slug);
  if (!sector) return {};
  return { title: sector.name, description: sector.description, alternates: { canonical: `/sectors/${sector.slug}/` } };
}

export default async function SectorPage({ params }: Props) {
  const { slug } = await params;
  const sector = SECTORS.find((s) => s.slug === slug);
  if (!sector) notFound();

  const path = `/sectors/${sector.slug}/`;
  const systems = (SECTOR_SYSTEMS[sector.slug] ?? [])
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s) => s !== undefined);
  const passports = PASSPORTS.filter((p) => p.sector === sector.slug);

  return (
    <>
      <PageHeader title={sector.name} crumbs={[["Home", "/"], ["Sectors", path], [sector.name, path]]} />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h6 className="eyebrow">Sector</h6>
            <h2>{sector.name}</h2>
            <p className="lede">{sector.description}</p>
          </div>
          <div className="note" style={{ marginBottom: 40 }}><p>Full page content is in preparation.</p></div>

          <div className="section-head">
            <h6 className="eyebrow">Systems</h6>
            <h2>Systems used in this type of project</h2>
          </div>
          <div className="tile-grid" style={{ marginBottom: 56 }}>
            {systems.map((s) => (
              <Link key={s.slug} className="tile" href={`/services/#${s.slug}`}>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <span className="tile-more">See this system <i className="fa fa-arrow-right" /></span>
              </Link>
            ))}
          </div>

          <div className="section-head">
            <h6 className="eyebrow">Evidence</h6>
            <h2>Project Passports in this sector</h2>
          </div>
          <div className="tile-grid">
            {passports.map((p) => (
              <Link key={p.id} className="tile" href={`/projects/${p.id.toLowerCase()}/`}>
                <span className="pid">Entry #{p.id}</span>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <Link className="btn btn-green" href={`/projects/?sector=${sector.slug}`}>
              Open in the passport library <i className="fa fa-arrow-right" />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
