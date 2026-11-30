/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import { ABOUT_TEXT, CERTIFICATES, STEPS, WHY } from "@/lib/company";
import { getPassports } from "@/lib/passports";
import { IMG, PHONE_DISPLAY, PHONE_TEL, SECTOR_ICONS, SECTORS } from "@/lib/site";

// Layout follows the live home page: hero carousel, about, service, products, why choose,
// certifications, partners. The sector tiles are added so visitors reach the Credentials page.

const SERVICE_POINTS = [
  "BIM gives us a clearer view of equipment size and detail",
  "Advanced cutting and welding machines ensure efficiency and quality",
  "Our installation team has been in the field for 10 years",
];

const PRODUCTS = [
  { img: "display/sandCover.png", title: "Sandwich Panel", text: "Lightweight modern partition with an insulating core: EPS, rock wool, glass wool or polyurethane (PU)." },
  { img: "products/ducting/ducting.png", title: "Ducting", text: "Metal ductwork that carries heated or cooled air through the building." },
  { img: "display/containerDisplay.png", title: "Container House", text: "A versatile, relocatable and cost-effective building, customisable for housing, offices and more." },
  { img: "products/aluminium/almbg.png", title: "Aluminium", text: "The accessories that turn sandwich panels into a finished installation, supplied to suit each project." },
  { img: "display/roofingDisplay.png", title: "Roofing", text: "The protective outer covering of a building's roof." },
  { img: "display/activityDisplay.png", title: "Activity House", text: "Sandwich panels applied to living quarters, site offices and activity houses." },
  { img: "display/insulatedDisplay.png", title: "Insulated Roof", text: "Insulated roof panels that combine sandwich panel and roofing in one product." },
  { img: "products/freezer/freezer.png", title: "Low-Temp. Refrigeration Unit", text: "Refrigeration that keeps temperatures below the freezing point of water." },
];


const PARTNERS = [
  "indo/aoset.png", "indo/concord.png", "indo/daiko.png", "indo/omt.png", "indo/PT%20prima%20jaya.jpg",
  "indo/sinar%20baja.png", "indo/wika.png", "cina/baosstell.jpeg", "cina/HSRCCC.png", "europe/oerliko.png",
  "europe/schott.png", "taiwan/chao%20long.png", "taiwan/paiho.png", "taiwan/sintra.png", "taiwan/tugyu.png",
  "taiwan/usi%20corporation.png", "taiwan/Wah%20hong.png", "taiwan/ysp%20sah.png", "baru/l1.jpg", "baru/l2.jpg",
  "baru/l3.png", "baru/l4.jpg", "baru/l5.png", "baru/l6.jpg", "baru/l7.png", "baru/l9.png", "baru/l10.png",
];

export default async function Home() {
  const published = (await getPassports()).filter((p) => !p.sample).length;
  // Counts that can be checked on the site, in place of the live site's "1000+" counters
  const STATS = [
    { icon: "fa-list", value: String(published), label: "Project Passports published", cls: "is-green" },
    { icon: "fa-industry", value: String(SECTORS.length), label: "Sectors served", cls: "is-indigo" },
    { icon: "fa-calendar-check", value: "2011", label: "Established in Indonesia", cls: "is-dark" },
  ];

  return (
    <>
      <HeroCarousel />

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
            <p style={{ marginTop: 28 }}><Link className="btn btn-green" href="/about/">More About Us</Link></p>
          </div>
        </div>
      </section>

      {/* Service */}
      <section className="section about-band">
        <div className="container about-split">
          <div>
            <h6 className="eyebrow">Our Service</h6>
            <h2>Bringing Technology, Building Trust.</h2>
            <p>With more than a hundred people in our team, we deliver the best quality and a one-stop service for your system:</p>
            <ul className="home-points">
              {SERVICE_POINTS.map((t) => <li key={t}><i className="fa fa-circle" aria-hidden="true" />{t}</li>)}
            </ul>
            <p>
              With professional design, installation and construction, combined with fine craftsmanship and excellent
              engineering, we have earned praise from many customers.
            </p>
            <a className="call-box" href={`tel:${PHONE_TEL}`}>
              <i className="fa fa-headphones" aria-hidden="true" />
              <span>
                <small>Call for any query!</small>
                <strong>{PHONE_DISPLAY}</strong>
              </span>
            </a>
          </div>
          <div className="stat-grid">
            {STATS.map((s) => (
              <div key={s.label} className={`stat-card ${s.cls}`}>
                <i className={`fa ${s.icon}`} aria-hidden="true" />
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
            <Link className="stat-card is-link" href="/services/">
              <i className="fa fa-arrow-right" aria-hidden="true" />
              <strong>Services</strong>
              <span>Six engineering systems, on one page</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Sectors */}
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

      {/* Products */}
      <section className="section about-band">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Our Products</h6>
            <h2>Explore Our Products</h2>
          </div>
          <div className="product-grid">
            {PRODUCTS.map((p) => (
              <article key={p.title} className="product-card">
                <div className="product-img"><img src={`${IMG}/${p.img}`} alt={p.title} loading="lazy" /></div>
                <div className="product-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <Link className="product-more" href="/services/#panels-ducting-manufacturing">
                    Read More <i className="fa fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section">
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

      {/* Certifications */}
      <section className="section about-band">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Our Certifications</h6>
            <h2>Company Certifications</h2>
          </div>
          <div className="cert-grid">
            {CERTIFICATES.map((c) => (
              <Link key={c.title} className="cert-card" href="/credentials/#certificates">
                <img src={`${IMG}/${c.img}`} alt={c.title} loading="lazy" />
                <h3>{c.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Our Partners</h6>
            <h2>Trusted By</h2>
          </div>
        </div>
        <div className="partner-slider" aria-label="Partner logos">
          <div className="partner-track">
            {[...PARTNERS, ...PARTNERS].map((src, i) => (
              <img key={i} src={`${IMG}/logo/${src}`} alt={i < PARTNERS.length ? "Partner logo" : ""} aria-hidden={i >= PARTNERS.length} loading="lazy" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
