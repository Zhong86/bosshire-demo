import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SampleNote from "@/components/SampleNote";
import { PROCESS, SERVICE_CONTENT } from "@/lib/content";
import { SERVICES } from "@/lib/site";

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
          <ol className="process">
            {PROCESS.map((p) => (
              <li key={p.step}>
                <strong>{p.step}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </ol>
          {SERVICES.map((s, i) => {
            const content = SERVICE_CONTENT[s.slug];
            return (
              <section key={s.slug} className="svc" id={s.slug}>
                <div className="svc-num">{String(i + 1).padStart(2, "0")}</div>
                <div className="svc-body">
                  <h2>{s.name}</h2>
                  <p className="lede svc-intro">{content?.intro ?? s.description}</p>
                  <div className="svc-cols">
                    <div>
                      <h3 className="svc-sub">What it covers</h3>
                      <ul className="check-list">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    {content && (
                      <div>
                        <h3 className="svc-sub">What we confirm with you</h3>
                        <ul className="svc-list">{content.parameters.map((x) => <li key={x}>{x}</li>)}</ul>
                      </div>
                    )}
                    {content && (
                      <div>
                        <h3 className="svc-sub">What you receive</h3>
                        <ul className="svc-list">{content.deliverables.map((x) => <li key={x}>{x}</li>)}</ul>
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
