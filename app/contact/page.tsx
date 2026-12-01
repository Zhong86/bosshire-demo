/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { EMAIL, EMAIL_PIK, IMG, PHONE_DISPLAY, PHONE_TEL, WA } from "@/lib/site";

// Content from green-cold.co.id/contact.html. There is no form backend: enquiries go out by
// email or WhatsApp.
export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact PT. Green Cold: WhatsApp, phone (0267) 845 9250, email, office in PIK Jakarta and factory in KIIC Karawang.",
  alternates: { canonical: "/contact/" },
};

const LOCATIONS = [
  {
    title: "Office",
    address: "7th Floor, Gold Coast Office, Liberty Tower, Pantai Indah Kapuk (PIK), Jakarta",
    img: "kantor/office2.png",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1980.9174362526657!2d106.7375478!3d-6.1025704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1d241e007f0d%3A0x7bf18422ba371c19!2sGold%20Coast%20Office!5e0!3m2!1sen!2sid!4v1697098132676!5m2!1sen!2sid",
  },
  {
    title: "Factory",
    address: "KIIC Lot V No. 8A, Margakaya, Teluk Jambe Barat, Kab. Karawang, Jawa Barat, Indonesia",
    img: "kantor/factory2.png",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.777246944146!2d107.2673032!3d-6.38777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e699e3f8dbc3769%3A0xe9c4b44caaddc780!2sPT.%20GREEN%20COLD!5e0!3m2!1sen!2sid!4v1697098015377!5m2!1sen!2sid",
  },
];

const SOCIALS = [
  { href: "https://www.instagram.com/ptgreencold.id", icon: "fab fa-instagram", label: "Instagram" },
  { href: "https://www.tiktok.com/@ptgreencold.id", icon: "bi bi-tiktok", label: "TikTok" },
  { href: "https://www.linkedin.com/in/ptgreencold", icon: "fab fa-linkedin-in", label: "LinkedIn" },
  { href: "https://www.youtube.com/channel/UC6NhN4DoKuymRBCIN-MlRBg", icon: "fab fa-youtube", label: "YouTube" },
];


const waText = encodeURIComponent("Hello, I have a question about your services");

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" label="Innovation Builds Future" crumbs={[["Home", "/"], ["Contact", "/contact/"]]} />

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h6 className="eyebrow">Get In Touch</h6>
            <h2>Contact For Any Query</h2>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <a className="btn btn-wa btn-lg btn-block" href={`https://wa.me/${WA}?text=${waText}`} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp" /> WhatsApp
              </a>
              <h3>Contact Information</h3>
              <ul className="contact-list">
                <li><i className="fa fa-envelope" /><span>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a> (Office 1 Karawang)</span></li>
                <li><i className="fa fa-envelope" /><span>Email: <a href={`mailto:${EMAIL_PIK}`}>{EMAIL_PIK}</a> (Office 2 PIK)</span></li>
                <li><i className="fa fa-phone" /><span>Phone: <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></span></li>
              </ul>
              <h3>Follow Us on Social Media</h3>
              <div className="contact-socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><i className={s.icon} /></a>
                ))}
              </div>
            </div>

            {LOCATIONS.map((l) => (
              <div key={l.title} className="contact-card location-card">
                <img src={`${IMG}/${l.img}`} alt={`Green Cold ${l.title.toLowerCase()}`} loading="lazy" />
                <h3>{l.title}</h3>
                <p><i className="fa fa-map-pin" /> {l.address}</p>
              </div>
            ))}
          </div>

          <div className="map-grid">
            {LOCATIONS.map((l) => (
              <div key={l.title}>
                <h3>{l.title} Location</h3>
                <iframe src={l.map} title={`${l.title} location map`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
