/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PassportFinder from "@/components/PassportFinder";
import { CERTIFICATES } from "@/lib/company";
import { getPassports } from "@/lib/passports";
import { IMG, SECTORS } from "@/lib/site";

// One page for the evidence a buyer checks: company certificates, then the Project Passport
// library. Each passport has its own permanent page at /credentials/<id>/.
export const metadata: Metadata = {
  title: "Credentials",
  description:
    "PT Green Cold credentials: NIB, Sandwich Panel TKDN certificate and test report, plus searchable Project Passports for data centre, pharmaceutical, food and electronics projects in Indonesia.",
  alternates: { canonical: "/credentials/" },
};

export default async function CredentialsPage() {
  const passports = await getPassports();
  const filters: [string, string][] = [["all", "All sectors"], ...SECTORS.map((s): [string, string] => [s.slug, s.name])];
  return (
    <>
      <PageHeader title="Credentials" crumbs={[["Home", "/"], ["Credentials", "/credentials/"]]} />

      <section className="section" id="certificates">
        <div className="container">
          <div className="section-head">
            <h6 className="eyebrow">Company Certificates</h6>
            <h2>Registered and certified</h2>
            <p className="lede">The documents behind our company registration and our factory-made sandwich panels.</p>
          </div>
          <div className="cert-grid">
            {CERTIFICATES.map((c) => (
              <a key={c.title} className="cert-card" href={`${IMG}/${c.img}`} target="_blank" rel="noopener noreferrer">
                <img src={`${IMG}/${c.img}`} alt={c.title} loading="lazy" />
                <h3>{c.title}</h3>
                <p className="cert-desc">{c.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-band" id="passports">
        <div className="container">
          <div className="section-head">
            <h6 className="eyebrow">Project Passports</h6>
            <h2>Find comparable projects in one minute</h2>
            <p className="lede">
              One page per delivered project, written in the shape a pre-qualification committee reads: sector, systems,
              capacity, schedule, contract role and acceptance. Every passport has a permanent link you can share.
            </p>
          </div>
          <PassportFinder passports={passports} filters={filters} />
        </div>
      </section>
    </>
  );
}
