import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PassportFinder from "@/components/PassportFinder";
import { PASSPORTS } from "@/lib/passports";

export const metadata: Metadata = {
  title: "Project Passports",
  description:
    "Searchable project evidence from PT Green Cold: HVAC, cleanroom, refrigeration and electrical projects for data centres, pharmaceutical, food and industrial plants in Indonesia.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Project Passports" crumbs={[["Home", "/"], ["Project Passports", "/projects/"]]} />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h6 className="eyebrow">Evidence Library</h6>
            <h2>Find comparable projects in one minute</h2>
            <p className="lede">
              One page per delivered project, written in the shape a pre-qualification committee reads: sector, systems,
              capacity, schedule, contract role and acceptance. Every passport has a permanent link you can share.
            </p>
          </div>
          <PassportFinder passports={PASSPORTS} />
          <div className="note" style={{ marginTop: 40 }}>
            <p>
              <strong>How we publish.</strong> Not every project can be named. Passports marked <strong>L0</strong> show
              capacity, sector and schedule only; the client is available under NDA. <strong>L2</strong> passports name the
              client only where the client has agreed or the record is already public. Every claim on this site points to a
              passport ID.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
