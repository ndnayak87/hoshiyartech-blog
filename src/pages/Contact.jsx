import { Link } from "react-router-dom";
import { CONTACT } from "../lib/company";
import { InstagramIcon, MailIcon, MapPinIcon, PhoneIcon } from "../components/Icons";

export default function Contact() {
  return (
    <div className="legal-page">
      <div className="container narrow">
        <nav className="legal-crumb">
          <Link to="/">HoshiyarTech</Link> <span>/</span> <span>Contact</span>
        </nav>

        <div className="contact-head">
          <img
            className="contact-logo"
            src="/logo-transparent.png"
            alt="HoshiyarTech — Technology को अंदर से समझें"
            width="230"
            height="173"
          />
          <h1>Contact HoshiyarTech</h1>
          <p className="legal-intro">
            Questions about an article, a product or a project? Send us a message — we usually
            reply within one business day.
          </p>
        </div>

        <div className="contact-grid">
          <a className="contact-card" href={`mailto:${CONTACT.email}`}>
            <span className="contact-ic"><MailIcon size={21} /></span>
            <b>Email</b>
            <small>{CONTACT.email}</small>
          </a>
          <a className="contact-card" href={`tel:${CONTACT.phoneRaw}`}>
            <span className="contact-ic"><PhoneIcon size={21} /></span>
            <b>Phone / WhatsApp</b>
            <small>{CONTACT.phone}</small>
          </a>
          <div className="contact-card">
            <span className="contact-ic"><MapPinIcon size={21} /></span>
            <b>Location</b>
            <small>{CONTACT.address}</small>
          </div>
          <a className="contact-card" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
            <span className="contact-ic"><InstagramIcon size={21} /></span>
            <b>Instagram</b>
            <small>{CONTACT.instagramHandle}</small>
          </a>
        </div>

        <div className="contact-map">
          <iframe
            title="HoshiyarTech location — Tilda, Raipur, Chhattisgarh"
            src="https://www.google.com/maps?q=Tilda%2C%20Raipur%2C%20Chhattisgarh&z=13&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="legal-body">
          <section>
            <h2>Product support</h2>
            <p>
              For help with a purchase, include your order or payment ID and the email used at
              checkout. Refund requests are handled under the{" "}
              <Link to="/refund">Refund Policy</Link>.
            </p>
          </section>
          <section>
            <h2>Project enquiries</h2>
            <p>
              For websites, apps, hosting or SEO, tell us what you need and share any reference
              sites you like. See our <Link to="/company">company page</Link> for services and
              past work.
            </p>
          </section>
          <section>
            <h2>Business details</h2>
            <p>
              HoshiyarTech · {CONTACT.address}, India · {CONTACT.registration}
            </p>
          </section>
        </div>

        <div className="legal-foot">
          <p className="legal-links">
            <Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link> ·{" "}
            <Link to="/refund">Refund</Link> · <Link to="/license">License</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
