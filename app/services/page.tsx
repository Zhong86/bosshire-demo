import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SECTOR_SYSTEMS, SECTORS, SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "HVAC and chilled water, cleanroom, refrigeration and cold storage, electrical and plumbing, central monitoring, and factory-made panels and ducting from PT Green Cold.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" crumbs={[["Home", "/"], ["Services", "/services/"]]} />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h6 className="eyebrow">One Stop Service</h6>
            <h2>Engineering systems we design, install and commission</h2>
            <p className="lede">
              Consultation, design, installation, commissioning and maintenance, from one contractor with its own panel and
              ducting factory.
            </p>
          </div>
          <ul className="svc-jump">
            {SERVICES.map((s) => <li key={s.slug}><a href={`#${s.slug}`}>{s.name}</a></li>)}
          </ul>
          {SERVICES.map((s, i) => {
            const usedIn = SECTORS.filter((sec) => SECTOR_SYSTEMS[sec.slug]?.includes(s.slug));
            return (
              <section key={s.slug} className="svc" id={s.slug}>
                <div className="svc-num">{String(i + 1).padStart(2, "0")}</div>
                <div className="svc-body">
                  <h2>{s.name}</h2>
                  <p className="lede">{s.description}</p>
                  <div className="svc-cols">
                    <div>
                      <h3 className="svc-sub">What it covers</h3>
                      <ul className="check-list">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    {usedIn.length > 0 && (
                      <div>
                        <h3 className="svc-sub">Used in</h3>
                        <ul className="f-tags svc-used">
                          {usedIn.map((sec) => <li key={sec.slug}><Link href={`/sectors/${sec.slug}/`}>{sec.name}</Link></li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}
