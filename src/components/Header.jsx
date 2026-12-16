import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { subscribePush, isSubscribed } from "../lib/notify";
import { CONTACT } from "../lib/company";
import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShoppingBagIcon,
  WhatsAppIcon,
} from "./Icons";

const SECTIONS = [
  { label: "Services", to: "/#services" },
  { label: "Articles", to: "/#articles" },
  { label: "Work", to: "/#work" },
  { label: "Process", to: "/#process" },
  { label: "FAQs", to: "/#faq" },
  { label: "Store", to: "/store" },
  { label: "Company", to: "/company" },
  { label: "Contact", to: "/contact" },
];

export default function Header({ setSearch }) {
  const { isAdmin, user, logout } = useAuth();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [bell, setBell] = useState(isSubscribed() ? "on" : "off");
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const on = () => setBell("on");
    window.addEventListener("push-sub", on);
    return () => window.removeEventListener("push-sub", on);
  }, []);

  useEffect(() => { setMobile(false); }, [pathname]);

  async function ring() {
    if (bell === "on") {
      alert("🔔 Notification pehle se ON hai! Naya article aate hi khabar milegi!");
      return;
    }
    setBell("...");
    const r = await subscribePush();
    if (r.ok) {
      setBell("on");
      alert("🔔 Done! Ab naya article aate hi notification milegi!");
    } else {
      setBell("off");
      alert("⚠️ " + r.error);
    }
  }

  function clearSearch() {
    if (setSearch) setSearch("");
    window.scrollTo(0, 0);
  }

  const active = (to) => (pathname === to ? "active" : "");

  return (
    <>
      <div className="top-strip">
        <div className="container">
          <span className="top-loc"><MapPinIcon size={13} /> Tilda, Raipur, Chhattisgarh · <b>Hindi-first technology media</b></span>
          <div className="top-links">
            <a href={`tel:${CONTACT.phoneRaw}`}><PhoneIcon size={13} /> {CONTACT.phone}</a>
            <a className="hide-mobile" href={`mailto:${CONTACT.email}`}><MailIcon size={13} /> {CONTACT.email}</a>
            <button className="top-btn" onClick={ring} title="Naye article ki notification">
              {bell === "on" ? "🔔 Notify ON" : bell === "..." ? "⏳ ..." : "🔔 Notify"}
            </button>
            {isAdmin && (
              <>
                <span className="hide-mobile">👑 {user}</span>
                <button className="top-btn" onClick={() => nav("/write")}>✍️ Write</button>
                <button className="top-btn" onClick={() => nav("/admin")}>Admin</button>
                <button className="top-btn" onClick={() => { logout(); nav("/"); }}>Logout</button>
              </>
            )}
          </div>
        </div>
      </div>

      <header className="header">
        <div className="nav">
          <Link to="/" className="brand" onClick={clearSearch}>
            <img
              src="/logo-256.webp"
              alt="Hoshiyar Tech"
              width="40"
              height="40"
              onError={(e) => { e.target.style.display = "none"; }}
            />
            <div className="brand-name">
              Hoshiyar <span>Tech</span>
              <small>Technology को अंदर से समझें</small>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {SECTIONS.map((s) => (
              <Link key={s.label} to={s.to} className={active(s.to)}>
                {s.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link className="btn btn-outline" to="/store"><ShoppingBagIcon size={16} /> Store</Link>
            <a className="btn btn-green" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
            <Link className="btn btn-red" to="/#quote">Free Quote</Link>
            <button
              className="menu-btn"
              aria-label="Menu"
              aria-expanded={mobile}
              onClick={() => setMobile((v) => !v)}
            >
              {mobile ? "✕" : "☰"}
            </button>
          </div>
        </div>

        <div className={"mobile-menu" + (mobile ? " open" : "")}>
          {SECTIONS.map((s) => (
            <Link key={s.label} to={s.to} onClick={() => setMobile(false)}>
              {s.label}
            </Link>
          ))}
          <div className="mobile-actions">
            <Link className="btn btn-outline" to="/store" onClick={() => setMobile(false)}><ShoppingBagIcon size={16} /> Store</Link>
            <a className="btn btn-green" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
            <Link className="btn btn-red" to="/#quote" onClick={() => setMobile(false)}>Free Quote</Link>
          </div>
        </div>
      </header>
    </>
  );
}
