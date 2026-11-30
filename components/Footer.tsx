import Link from "next/link";
import { EMAIL, EMAIL_PIK, IMG, PHONE_DISPLAY, PHONE_TEL, SECTORS, WA } from "@/lib/site";
import BackToTop from "./BackToTop";

export default function Footer() {
  return (
    <>
      <footer className="footer" style={{ ["--footer-img" as string]: `url('${IMG}/map.png')` }}>
        <div className="container">
          <div className="footer-grid">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="footer-logo" src={`${IMG}/Green%20Cold%20Logo.png`} alt="PT Green Cold" />
              <p>
                PT. Green Cold focuses on cleanroom systems for electronics, pharmaceutical, food and other industries,
                together with industrial equipment installation, mechanical and electrical engineering, central
                chilled-water air conditioning, central monitoring systems and cold storage engineering.
              </p>
            </div>
            <div>
              <h4>Contact Information</h4>
              <div className="contact-info"><i className="fa fa-phone-alt" /><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></div>
              <div className="contact-info"><i className="fab fa-whatsapp" /><a href={`https://wa.me/${WA}`}>WhatsApp</a></div>
              <div className="contact-info"><i className="fa fa-envelope" /><a href={`mailto:${EMAIL}`}>{EMAIL} (Office 1 Karawang)</a></div>
              <div className="contact-info"><i className="fa fa-envelope" /><a href={`mailto:${EMAIL_PIK}`}>{EMAIL_PIK} (Office 2 PIK)</a></div>
              <div className="socials">
                <a href="https://www.instagram.com/ptgreencold.id" aria-label="Instagram"><i className="fab fa-instagram" /></a>
                <a href="https://www.youtube.com/channel/UC6NhN4DoKuymRBCIN-MlRBg" aria-label="YouTube"><i className="fab fa-youtube" /></a>
                <a href="https://www.linkedin.com/in/ptgreencold" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
              </div>
            </div>
            <div>
              <h4>Sectors</h4>
              <ul className="footer-links">
                {SECTORS.map((s) => (
                  <li key={s.slug}><Link href={`/sectors/${s.slug}/`}>{s.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link href="/projects/">Project Passports</Link></li>
                <li><Link href="/services/">Services</Link></li>
                <li><Link href="/credentials/">Credentials</Link></li>
                <li><Link href="/about/">About Us</Link></li>
                <li><Link href="/contact/">Contact Us</Link></li>
                <li><Link href="/contact/#pre-qual">Pre-Qual Pack</Link></li>
              </ul>
            </div>
          </div>
          <div className="copyright">Copyright © 2026 PT Green Cold · Full reference list available under NDA</div>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}
