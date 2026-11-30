import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PassportField from "@/components/PassportField";
import { DisclosureTags } from "@/components/PassportFinder";
import { CopyLink, PrintButton } from "@/components/VerifyActions";
import { getPassport, getPassports, type Passport } from "@/lib/passports";
import { DOMAIN, EMAIL, PHONE_DISPLAY, PHONE_TEL, UPDATED, WA } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };

const fieldText = (p: Passport) => p.fields.map((f) => f.text).filter(Boolean).join(". ");

// New rows added to the sheet get their page on first visit, without a redeploy.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getPassports()).map((p) => ({ id: p.id.toLowerCase() }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPassport((await params).id);
  if (!p) return {};
  const path = `/credentials/${p.id.toLowerCase()}/`;
  return {
    title: `Project Passport #${p.id}: ${p.title}`,
    description: `${fieldText(p)}. Project Passport from PT Green Cold, MEP engineering contractor in Indonesia.`,
    alternates: { canonical: path },
    // Example / template entries stay out of search engines until replaced with a real record
    robots: p.sample ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function PassportPage({ params }: Props) {
  const { id } = await params;
  const all = await getPassports();
  const p = all.find((x) => x.id.toLowerCase() === id.toLowerCase());
  if (!p) notFound();

  const path = `/credentials/${p.id.toLowerCase()}/`;
  const url = DOMAIN + path;
  const entry = `Entry #${p.id}`;
  const related = (
    all.filter((r) => r.sector === p.sector && r.id !== p.id).length
      ? all.filter((r) => r.sector === p.sector && r.id !== p.id)
      : all.filter((r) => r.id !== p.id && !r.sample)
  ).slice(0, 3);
  const waHref = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello Green Cold, I would like to verify Project Passport #${p.id} (${url}).`)}`;
  const ndaHref = `mailto:${EMAIL}?subject=${encodeURIComponent(`Pre-qualification request: Project Passport #${p.id}`)}`;
  const ld = p.sample
    ? null
    : {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: `Project Passport #${p.id}: ${p.title}`,
        description: fieldText(p),
        url,
        identifier: p.id,
        about: p.sectorName,
        creator: { "@type": "Organization", name: "PT Green Cold", url: DOMAIN },
        dateModified: UPDATED,
      };

  return (
    <>
      <PageHeader
        title={p.title}
        crumbs={[["Home", "/"], ["Credentials", "/credentials/"], [entry, path]]}
        label={`Project Passport — ${entry}`}
        tags={<><span className="tag">{p.sectorName}</span><span className="tag"><i className="fa fa-check" /> Completed{p.completed ? ` ${p.completed}` : ""}</span><DisclosureTags passport={p} /></>}
      />
      <section className="section">
        <div className="container">
          {p.sample && (
            <div className="note note-warn" style={{ marginBottom: 32 }}>
              <p>
                <strong>Example / template entry.</strong> These values show the passport format and are not a confirmed
                Green Cold project record. This page is set to <code>noindex</code> and stays out of the sitemap until a
                reviewing engineer replaces and approves it.
              </p>
            </div>
          )}
          <div className="passport-layout">
            <article>
              <div className="pp-sheet">
                <div className="pp-sheet-head">
                  <span className="pp-sheet-title">Project Passport</span>
                  <span className="pp-sheet-id">{entry}</span>
                </div>
                {p.fields.map((f) => <PassportField key={f.label} field={f} />)}
              </div>
              <div className="block no-print">
                <h6 className="eyebrow">More Projects</h6>
                <h2>Related passports</h2>
                <div className="related">
                  {related.map((r) => (
                    <Link key={r.id} href={`/credentials/${r.id.toLowerCase()}/`}>
                      <span>{r.title}</span>
                      <span className="pid">#{r.id}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
            <aside className="verify" aria-labelledby="verify-h">
              <h2 id="verify-h">Verify this project</h2>
              <p>Share this permanent link in a referral, tender file or email. It will not change.</p>
              <CopyLink url={url} />
              <a className="btn btn-wa btn-block" href={waHref}><i className="fab fa-whatsapp" /> Ask about #{p.id}</a>
              <a className="btn btn-green btn-block" href={ndaHref}><i className="fa fa-lock" /> Request redacted sign-off</a>
              <PrintButton />
              <a className="phone" href={`tel:${PHONE_TEL}`}><i className="fa fa-headphones" />{PHONE_DISPLAY}</a>
              <p><Link href="/contact/#pre-qual">Get the full Pre-Qual Pack</Link> (NIB, TKDN, passport set).</p>
            </aside>
          </div>
        </div>
      </section>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
    </>
  );
}
