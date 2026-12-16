import { Link, useLocation } from "react-router-dom";
import { CONTACT } from "../lib/company";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  TelegramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./Icons";

export default function Footer() {
  const { pathname } = useLocation();
  if (/^\/(write|edit|admin|login)/.test(pathname)) return null;

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/company" title="About HoshiyarTech">
            <b>Hoshiyar <span>Tech</span></b>
          </Link>
          <p>
            Practical technology guides, digital products and web solutions from Tilda,
            Raipur, Chhattisgarh. Hindi-first, useful and easy to understand.
          </p>
          <span className="footer-badge">Udyam Registered · MSME</span>

          <div className="footer-social">
            <a className="fs-ic wa" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${CONTACT.phone}`} title={`WhatsApp ${CONTACT.phone}`}>
              <WhatsAppIcon />
            </a>
            <a className="fs-ic ig" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${CONTACT.instagramHandle}`} title={`Instagram ${CONTACT.instagramHandle}`}>
              <InstagramIcon />
            </a>
            <a className="fs-ic fb" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="HoshiyarTech Facebook" title="Facebook">
              <FacebookIcon />
            </a>
            <a className="fs-ic yt" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="HoshiyarTech YouTube channel" title="YouTube">
              <YouTubeIcon />
            </a>
            {CONTACT.telegram ? (
              <a className="fs-ic tg" href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" aria-label="HoshiyarTech Telegram" title="Telegram">
                <TelegramIcon />
              </a>
            ) : (
              <span className="fs-ic tg" title="Telegram — link coming soon" aria-label="Telegram (link coming soon)">
                <TelegramIcon />
              </span>
            )}
            <a className="fs-ic mail" href={`mailto:${CONTACT.email}`} aria-label={`Email ${CONTACT.email}`} title={`Email ${CONTACT.email}`}>
              <MailIcon />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/#articles">Articles</Link>
          <Link to="/store">Digital Store</Link>
          <Link to="/company">About us</Link>
          <Link to="/locator">Service areas</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <Link to="/#services">Website development</Link>
          <Link to="/#services">Digital store setup</Link>
          <Link to="/#services">SEO & content</Link>
          <Link to="/#services">AI & automation</Link>
          <Link to="/#quote">Free quote</Link>
        </div>

        <div className="footer-col">
          <h4>Legal</h4>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/refund">Refund</Link>
          <Link to="/license">License</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} HoshiyarTech. All rights reserved.</span>
        <span className="footer-contact">
          <a href={`tel:${CONTACT.phoneRaw}`}>
            <PhoneIcon size={13} />
            {CONTACT.phone}
          </a>
          <span className="loc-back-sep">·</span>
          <a href={`mailto:${CONTACT.email}`}>
            <MailIcon size={13} />
            {CONTACT.email}
          </a>
        </span>
      </div>
    </footer>
  );
}
