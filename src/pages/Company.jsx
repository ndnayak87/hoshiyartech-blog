import { Link } from "react-router-dom";
import { SEED_BLOGS, CATEGORIES } from "../lib/seed";
import { SERVICES, PROJECTS, WHY, FAQ, CONTACT } from "../lib/company";
import {
  BadgeCheckIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "../components/Icons";

export default function Company() {
  return (
    <div className="co-page">
      <div className="container">
        {/* Hero */}
        <section className="co-hero2">
          <div className="co-hero-copy">
            <span className="co-eyebrow">🌐 HoshiyarTech • Tilda, Raipur, Chhattisgarh</span>
            <h1>
              Technology समझते हैं,
              <br />
              <span className="grad">और बनाते भी हैं।</span>
            </h1>
            <p className="lead">
              HoshiyarTech ek Hindi technology blog aur digital studio hai. Hum websites,
              mobile apps, hosting aur SEO sambhalte hain — simple process, saaf
              communication aur kaam ke baad bhi support.
            </p>
            <div className="co-cta-row">
              <a
                className="btn btn-primary"
                href={`mailto:${CONTACT.email}?subject=Website%20project%20enquiry`}
              >
                Project shuru karein
              </a>
              <Link className="btn btn-ghost" to="/">
                Articles padhein
              </Link>
            </div>
            <div className="co-badges">
              <span>✔ Udyam Registered (MSME)</span>
              <span>✔ Hindi + English support</span>
              <span>✔ Direct developer contact</span>
            </div>
          </div>

          <div className="co-hero-card">
            <img src="/logo-256.webp" alt="HoshiyarTech logo" width="118" height="118" />
            <b>HoshiyarTech</b>
            <span>Technology को अंदर से समझें</span>
            <div className="co-mini-stats">
              <div>
                <b>5+</b>
                <span>Live Sites</span>
              </div>
              <div>
                <b>{SEED_BLOGS.length}</b>
                <span>Articles</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="co-stat-strip">
          <div>
            <b>5+</b>
            <span>Live Websites</span>
          </div>
          <div>
            <b>{SEED_BLOGS.length}</b>
            <span>Hindi Articles</span>
          </div>
          <div>
            <b>{CATEGORIES.length}</b>
            <span>Technology Categories</span>
          </div>
          <div>
            <b>{SERVICES.length}</b>
            <span>Core Services</span>
          </div>
        </div>

        {/* Services */}
        <section className="co-sec">
          <div className="co-sec-head">
            <h2>💼 Hum kya banate hain</h2>
            <p>
              Idea se launch tak — design, development, hosting aur SEO, sab ek hi team se.
            </p>
          </div>
          <div className="co-services">
            {SERVICES.map((s) => (
              <div className="co-service" key={s.title}>
                <div className="ico">{s.emoji}</div>
                <b>{s.title}</b>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Work */}
        <section className="co-sec">
          <div className="co-sec-head">
            <h2>🏆 Our Work</h2>
            <p>Hamare banaye aur host kiye gaye live projects.</p>
          </div>
          <div className="co-work">
            {PROJECTS.map((p) => (
              <a
                className="co-work-card"
                key={p.title}
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                <div className="co-work-thumb">
                  <span className="co-live">● Live</span>
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="co-work-body">
                  <b>
                    {p.emoji} {p.title}
                  </b>
                  <p>{p.desc}</p>
                  <span className="dom">{p.url.replace("https://", "")} ↗</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="co-sec">
          <div className="co-sec-head">
            <h2>✅ Kyun HoshiyarTech?</h2>
            <p>Kaam ke teen simple usool — jo har project me follow hote hain.</p>
          </div>
          <div className="co-why">
            {WHY.map((w) => (
              <div key={w.title}>
                <b>
                  <span>{w.icon}</span> {w.title}
                </b>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="co-sec">
          <div className="co-sec-head">
            <h2>Connect</h2>
            <p>Sawaal ho ya project — seedhe baat karein. Reply aam taur par 24 ghante me.</p>
          </div>
          <div className="co-contact">
            <div className="co-contact-card">
              <div className="co-row">
                <span className="ic"><MailIcon size={17} /></span>
                <div>
                  <small>Email</small>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </div>
              <div className="co-row">
                <span className="ic"><PhoneIcon size={17} /></span>
                <div>
                  <small>Phone</small>
                  <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
                </div>
              </div>
              <div className="co-row">
                <span className="ic"><MapPinIcon size={17} /></span>
                <div>
                  <small>Address</small>
                  <span>{CONTACT.address}</span>
                </div>
              </div>
              <div className="co-row">
                <span className="ic"><InstagramIcon size={17} /></span>
                <div>
                  <small>Instagram</small>
                  <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                    {CONTACT.instagramHandle}
                  </a>
                </div>
              </div>
              <div className="co-row">
                <span className="ic"><BadgeCheckIcon size={17} /></span>
                <div>
                  <small>Registration</small>
                  <span>{CONTACT.registration}</span>
                </div>
              </div>
            </div>

            <div className="co-cta-card">
              <h3>Naya project hai?</h3>
              <p>
                Requirement bhejein — website, app ya SEO. Hum scope, timeline aur cost
                likhit me bata denge. Koi obligation nahi.
              </p>
              <a
                className="btn"
                href={`mailto:${CONTACT.email}?subject=Project%20enquiry%20—%20HoshiyarTech`}
              >
                Email bhejein →
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="co-sec">
          <div className="co-sec-head">
            <h2>❓ Aksar puche jaane wale sawaal</h2>
          </div>
          <div className="co-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="hint" style={{ textAlign: "center", margin: "30px 0 10px" }}>
          <Link to="/" className="linklike">
            ← Wapas articles par
          </Link>
        </p>
      </div>
    </div>
  );
}
