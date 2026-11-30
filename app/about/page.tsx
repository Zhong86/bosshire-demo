/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { ABOUT_TEXT, STEPS, WHY } from "@/lib/company";
import { IMG } from "@/lib/site";

// Content copied from green-cold.co.id/about.html (spelling tidied). Images load from the live site.
export const metadata: Metadata = {
  title: "About Us",
  description:
    "PT. Green Cold, founded in 2011: cleanroom systems, industrial equipment installation, mechanical and electrical engineering, central chilled-water air conditioning, central monitoring and cold storage engineering.",
  alternates: { canonical: "/about/" },
};

const COMPANY_INFO: [string, string][] = [
  ["Company Name", "PT. Green Cold"],
  ["Tax Identification Number (NPWP)", "31.290.594.6-413.000"],
  ["Established", "2011"],
  ["Main Scope", "Production and Manufacturing"],
];

const PHILOSOPHIES: { icon: string; title: string; items: string[] }[] = [
  { icon: "fa-star", title: "Core Philosophy", items: ["Quality oriented", "Customer satisfaction oriented", "Employee development oriented"] },
  {
    icon: "fa-shield-alt",
    title: "Quality Philosophy",
    items: [
      "Concept: Meet the demands, take precautions against loss",
      "Goal: Achieve the highest excellence",
      "Practice: Projects completed within the target date, with applicable materials and appropriate methods",
    ],
  },
  { icon: "fa-users", title: "Management Philosophy", items: ["People-oriented", "Self-management"] },
  {
    icon: "fa-trophy",
    title: "Services Philosophy",
    items: [
      "Concept: Self-contribution, quality-oriented, pursuing excellence",
      "Target: Lifelong customers",
      "Practice: Needs are clearly defined, and commitments are completely fulfilled",
    ],
  },
  { icon: "fa-bullseye", title: "Operation Philosophy", items: ["Customer relationship is the foundation for company growth"] },
];

const TEAMS = [
  { img: "team/officeteam2.png", title: "Office Team", text: "Provides professional administrative support to ensure smooth operations within the company." },
  { img: "team/engineer1.png", title: "Engineering Team", text: "Responsible for planning, developing and maintaining the company's technical systems." },
  { img: "team/purchasing1.png", title: "Purchasing Team", text: "Manages the procurement of goods and raw materials to support the company's operations." },
  { img: "team/finance1.png", title: "Finance Team", text: "Handles the company's financial matters, including budgeting and cash-flow management." },
  { img: "team/HRD2.png", title: "HRD & GA Team", text: "Manages human resources, employee development and general administrative tasks." },
  { img: "team/office%20prod%20ware1.png", title: "Warehouse & Production Team", text: "Manages warehouse inventory and oversees the production processes." },
  { img: "team/marketing1.png", title: "Marketing Team", text: "Focuses on marketing strategies, promotions and brand development to drive sales growth." },
];

const OFFICE = ["kantor/kantor1.jpg", "kantor/kantor2.png", "kantor/kantor3.png", "kantor/kantor4.png"];
const GALLERY = ["galeri1.jpg", "galeri2.jpg", "galeri3.jpg", "galeri4.jpg", "galeri5.jpg", "galeri6.jpg", "galer7.jpg", "galeri8.jpg"];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" label="Innovation Builds Future" crumbs={[["Home", "/"], ["About", "/about/"]]} />

      {/* About */}
      <section className="section">
        <div className="container about-split">
          <img className="about-photo" src={`${IMG}/about.jpg`} alt="PT. Green Cold" />
          <div>
            <h6 className="eyebrow">About Us</h6>
            <h2>Manufacture Solutions</h2>
            <p>{ABOUT_TEXT}</p>
            <ol className="about-steps">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <i className={`fa ${s.icon}`} aria-hidden="true" />
                  <div>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Company information */}
      <section className="section about-band">
        <div className="container about-split">
          <div>
            <h6 className="eyebrow">Company Information</h6>
            <h2>PT. Green Cold</h2>
            <p>
              PT. Green Cold was founded in 2011. Over these years, we have focused on cleanroom systems (including
              electronics, pharmaceuticals, food and other industries). We also specialize in industrial equipment
              installation, mechanical and electrical engineering, central chilled-water air conditioning systems, central
              monitoring systems and cold storage engineering.
            </p>
            <table className="record">
              <tbody>
                {COMPANY_INFO.map(([k, v]) => (
                  <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="photo-grid">
            {OFFICE.map((src, i) => <img key={src} src={`${IMG}/${src}`} alt={`Green Cold office ${i + 1}`} loading="lazy" />)}
          </div>
        </div>
      </section>

      {/* Philosophies */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Values</h6>
            <h2>Our Guiding Philosophies</h2>
          </div>
          <div className="philosophy-grid">
            {PHILOSOPHIES.map((p) => (
              <div key={p.title} className="philosophy-card">
                <i className={`fas ${p.icon}`} aria-hidden="true" />
                <h3>{p.title}</h3>
                <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section about-band">
        <div className="container about-split">
          <div>
            <h6 className="eyebrow">Why You Should Choose Green Cold</h6>
            <h2>Built locally, delivered as one service</h2>
            <ul className="why-list">
              {WHY.map((w) => (
                <li key={w.title}>
                  <i className={`fa ${w.icon}`} aria-hidden="true" />
                  <div>
                    <strong>{w.title}</strong>
                    <span>{w.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <img className="about-photo" src={`${IMG}/electrical.JPG`} alt="Green Cold electrical works" loading="lazy" />
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Our Team</h6>
            <h2>Expert Team Members</h2>
          </div>
          <div className="team-grid">
            {TEAMS.map((t) => (
              <div key={t.title} className="team-card">
                <img src={`${IMG}/${t.img}`} alt={t.title} loading="lazy" />
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section about-band">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Our Gallery</h6>
            <h2>Project Reference</h2>
          </div>
          <div className="gallery-grid">
            {GALLERY.map((g, i) => <img key={g} src={`${IMG}/galeri/${g}`} alt={`Project reference ${i + 1}`} loading="lazy" />)}
          </div>
        </div>
      </section>
    </>
  );
}
