import { Link, useLocation } from "react-router-dom";
import { CONTACT } from "../lib/company";

const ICONS = {
  whatsapp: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.22.84.86-3.14-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.7 8.23 8.24 0 4.54-3.7 8.23-8.24 8.23z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
    </svg>
  ),
};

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
              {ICONS.whatsapp}
            </a>
            <a className="fs-ic ig" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${CONTACT.instagramHandle}`} title={`Instagram ${CONTACT.instagramHandle}`}>
              {ICONS.instagram}
            </a>
            <a className="fs-ic fb" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="HoshiyarTech Facebook" title="Facebook">
              {ICONS.facebook}
            </a>
            <a className="fs-ic yt" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" aria-label="HoshiyarTech YouTube channel" title="YouTube">
              {ICONS.youtube}
            </a>
            {CONTACT.telegram ? (
              <a className="fs-ic tg" href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" aria-label="HoshiyarTech Telegram" title="Telegram">
                {ICONS.telegram}
              </a>
            ) : (
              <span className="fs-ic tg" title="Telegram — link coming soon" aria-label="Telegram (link coming soon)">
                {ICONS.telegram}
              </span>
            )}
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
          <Link to="/login">Admin</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} HoshiyarTech. All rights reserved.</span>
        <span>
          <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
          <span className="loc-back-sep">·</span>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </span>
      </div>
    </footer>
  );
}
