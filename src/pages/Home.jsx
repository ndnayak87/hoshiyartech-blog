import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../lib/seed";
import { cardThumb } from "../lib/img";
import { ALL_PRODUCTS } from "../lib/storePage";
import { CONTACT } from "../lib/company";
import { WhatsAppIcon } from "../components/Icons";

const SERVICES = [
  {
    num: "01",
    tag: "Websites",
    title: "Website Design & Development",
    desc: "Fast, mobile-first websites that look good and actually bring enquiries — built with clear structure, not guesswork.",
    points: ["React, Vite or WordPress", "Mobile-first responsive layout", "Speed, SSL and hosting setup"],
    start: "Best for: business sites, portfolios, temple and trust websites.",
    link: "/#quote",
    cta: "Get a website quote",
  },
  {
    num: "02",
    tag: "Digital commerce",
    title: "Digital Store Setup",
    desc: "Sell ebooks, templates and digital products with a clean storefront, secure checkout and simple delivery.",
    points: ["Product pages and previews", "Payment and delivery flow", "Download and support pages"],
    start: "Best for: creators, coaches and small digital product brands.",
    link: "/store",
    cta: "See the Hoshiyar Store",
  },
  {
    num: "03",
    tag: "Search growth",
    title: "SEO & Content Systems",
    desc: "Technical SEO, sitemaps, schema and content structure so Google can understand and rank every page.",
    points: ["Meta, canonical and schema", "Sitemap and Search Console", "Hindi content planning"],
    start: "Best for: blogs, local businesses and service websites.",
    link: "/#articles",
    cta: "See our content",
  },
  {
    num: "04",
    tag: "AI & automation",
    title: "AI & Business Automation",
    desc: "Practical AI workflows and small automations that save time — without adding complicated tools your team will not use.",
    points: ["AI content and research flows", "WhatsApp and form workflows", "Repeat-task automation"],
    start: "Best for: founders and teams doing repetitive digital work.",
    link: "/#quote",
    cta: "Discuss an automation",
  },
];

const WORK = [
  {
    title: "Maa Banjari Dham",
    tag: "Temple website",
    desc: "Official website for Maa Banjari Dham Khapri (Madhi), Tilda-Raipur — design, hosting and local SEO.",
    image: "/our-work-banjari.webp",
    href: "https://maabanjaridham.in/",
    external: true,
    cta: "Visit live site",
  },
  {
    title: "HoshiyarTech Data Center Guide",
    tag: "In-depth article",
    desc: "A detailed Hindi guide to India's data center investment and AI infrastructure boom, with sources and images.",
    image: "/india-data-center-investment-ai-infrastructure-2026.webp",
    href: "/post/india-data-center-investment-ai-infrastructure-2026",
    external: false,
    cta: "Read the article",
  },
  {
    title: "Swasth Jeevan Ke Sutra",
    tag: "Digital product",
    desc: "A practical Hindi health ebook with daily routines, food habits and family-friendly action steps.",
    image: "/store/health/health-ebook-banner.webp",
    href: "/store/swasth-jeevan-ke-sutra",
    external: false,
    cta: "View the ebook",
  },
];

const PROCESS = [
  {
    title: "Discover",
    desc: "A short conversation about your goal, audience and what success should look like.",
  },
  {
    title: "Plan",
    desc: "Clear scope, page list, timeline and price — written down before work starts.",
  },
  {
    title: "Build",
    desc: "Design, content and development with regular previews and simple feedback.",
  },
  {
    title: "Launch & support",
    desc: "Testing, SEO checks, handover and support for the first changes after launch.",
  },
];

const WHY = [
  {
    icon: "⚡",
    title: "Fast and lightweight",
    desc: "Static-first builds, optimized images and less JavaScript — pages open quickly even on slow connections.",
  },
  {
    icon: "🔍",
    title: "SEO from day one",
    desc: "Clean titles, meta tags, canonical URLs, sitemap and structured data on every important page.",
  },
  {
    icon: "🛠️",
    title: "Easy to maintain",
    desc: "Simple code and a friendly admin flow so adding new content does not need a developer every time.",
  },
  {
    icon: "🤝",
    title: "Direct communication",
    desc: "You talk to the person doing the work. No call centre, no hidden handoffs, no confusing reports.",
  },
];

const FAQS = [
  {
    q: "Kya HoshiyarTech sirf ek blog hai?",
    a: "Nahi. HoshiyarTech par Hindi technology articles ke saath digital products, websites aur SEO/automation services bhi milti hain. Blog readers ke liye hai, aur services un businesses ke liye jo online strong hona chahte hain.",
  },
  {
    q: "Website banane me kitna time lagta hai?",
    a: "Project ki size par depend karta hai — simple business site 3–7 din, bade project 2–4 hafte. Requirement samajhne ke baad exact timeline aur cost likhit me di jati hai.",
  },
  {
    q: "Kya aap purani website ko fast aur SEO-friendly bana sakte hain?",
    a: "Haan. Hum existing site ka audit karte hain — page speed, mobile view, meta tags, sitemap aur indexing — phir zaroori sudhaar karte hain.",
  },
  {
    q: "Digital products kaise milte hain?",
    a: "Store page se product choose karein, checkout complete karein, aur payment ke baad download link email par milta hai. Koi physical shipping nahi hoti.",
  },
  {
    q: "Aap kaunse platforms par kaam karte hain?",
    a: "React + Vite, static hosting (Firebase/Netlify), WordPress aur custom HTML/CSS. Platform aapki zaroorat ke hisaab se chuna jata hai, trend ke hisaab se nahi.",
  },
  {
    q: "Quote ya consultation ke liye kya karna hai?",
    a: "Hero form me service, naam aur phone number bhariye — WhatsApp chat khul jayegi. Ya seedha WhatsApp/email par message bhej dijiye. Pehli baat free hai.",
  },
];

function sendQuote(e) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const service = String(f.get("service") || "Website / digital project");
  const name = String(f.get("name") || "").trim();
  const phone = String(f.get("phone") || "").trim();
  const text = `Namaste HoshiyarTech!%0A%0AMujhe ${encodeURIComponent(service)} ke baare me baat karni hai.%0ANaam: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}`;
  window.open(`${CONTACT.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
}

export default function Home({ blogs, search, setSearch }) {
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    const q = (search || "").trim().toLowerCase();
    return blogs
      .filter((b) => {
        const okCat = cat === "All" || b.category === cat;
        const hay = (b.title + " " + b.excerpt + " " + b.content + " " + (b.tags || []).join(" ")).toLowerCase();
        return okCat && (!q || hay.includes(q));
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [blogs, search, cat]);

  const changeSearch = setSearch || (() => {});

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">Hindi-first technology media · Tilda, Raipur</div>
            <h1>
              Technology को <span className="red hi">आसान</span> बनाते हैं.
            </h1>
            <p className="lead">
              AI, Mobile, Computer, Internet और Digital Business पर practical Hindi guides —
              plus websites, digital products और content systems for readers and small businesses.
            </p>
            <div className="hero-checks">
              <span>✓ Clear scope</span>
              <span>✓ Practical guides</span>
              <span>✓ Complete handover</span>
            </div>
            <div className="hero-actions">
              <Link to="/#articles" className="btn btn-red">Latest articles पढ़ें →</Link>
              <Link to="/#quote" className="btn btn-outline">Discuss your project</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><b>{blogs.length}</b><span>Hindi articles</span></div>
              <div className="hero-stat"><b>{ALL_PRODUCTS.length}</b><span>Digital products</span></div>
              <div className="hero-stat"><b>7</b><span>Live websites</span></div>
              <div className="hero-stat"><b>{CATEGORIES.length}</b><span>Tech categories</span></div>
            </div>
            <div className="hero-note">Serving readers and businesses across India · Quotes in INR</div>
          </div>

          <div className="quote-card" id="quote">
            <div className="q-eyebrow">Free project quote</div>
            <h2>Apna project discuss करें</h2>
            <p className="q-sub">Short form. Direct WhatsApp reply. No spam, no sales calls.</p>
            <form onSubmit={sendQuote}>
              <div className="field">
                <label htmlFor="quote-service">What do you need? <em>*</em></label>
                <select id="quote-service" name="service" required defaultValue="Website design & development">
                  <option>Website design &amp; development</option>
                  <option>Digital store setup</option>
                  <option>SEO &amp; content systems</option>
                  <option>AI &amp; business automation</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="quote-name">Your name <em>*</em></label>
                <input id="quote-name" name="name" placeholder="e.g. Rahul Verma" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="quote-phone">Phone / WhatsApp <em>*</em></label>
                <div className="phone-row">
                  <span className="cc">🇮🇳 +91</span>
                  <input id="quote-phone" name="phone" type="tel" inputMode="tel" placeholder="98765 43210" required autoComplete="tel" />
                </div>
              </div>
              <button className="btn btn-red" type="submit"><WhatsAppIcon size={16} /> Send on WhatsApp</button>
              <div className="lock">🔒 Your details stay private.</div>
              <div className="fine">
                By submitting you agree to be contacted about this enquiry. We usually reply within one business day.
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="page-section" id="services">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">What we do</div>
            <h2>Content, products and websites — built with purpose.</h2>
            <p>
              HoshiyarTech is a small, independent studio. We publish useful Hindi technology
              guides and help readers turn that knowledge into clean digital projects.
            </p>
          </div>
          <div className="service-grid">
            {SERVICES.map((s) => (
              <div className="service-card" key={s.num}>
                <div className="service-top">
                  <span className="service-num">{s.num}</span>
                  <span className="service-tag">{s.tag}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="service-list">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <p className="service-start"><b>Starting point:</b> {s.start}</p>
                <Link className="text-link" to={s.link}>{s.cta} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section section-soft" id="articles">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Latest from HoshiyarTech</div>
            <h2>नई Technology, आसान हिंदी में.</h2>
            <p>
              AI, computers, mobile, cars, internet aur digital business — har topic par
              practical guides, examples aur honest explanations.
            </p>
          </div>

          <div className="article-tools">
            <input
              className="article-search"
              placeholder="🔍 Article search करें..."
              value={search || ""}
              onChange={(e) => changeSearch(e.target.value)}
              aria-label="Search articles"
            />
            <div className="article-chips">
              {["All", ...CATEGORIES].map((c) => (
                <button
                  key={c}
                  className={"article-chip" + (cat === c ? " active" : "")}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <span className="article-count">{filtered.length} articles</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <h3>😕 Kuch nahi mila</h3>
              <p>Search badlo ya doosri category choose karein.</p>
            </div>
          ) : (
            <div className="article-grid">
              {filtered.map((b) => (
                <Link key={b.id} to={`/post/${b.slug || b.id}`} className="article-card">
                  <div className="article-img">
                    {b.image ? (
                      <img
                        src={cardThumb(b.image)}
                        alt={b.imageAlt || b.title}
                        width="640"
                        height="360"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = b.image; }}
                      />
                    ) : (
                      <div style={{ display: "grid", placeItems: "center", height: "100%", fontSize: 48 }}>{b.cover || "📝"}</div>
                    )}
                  </div>
                  <div className="article-body">
                    <div className="article-cat">{b.category} <span>· {b.readTime} min read</span></div>
                    <h3>{b.title}</h3>
                    <p>{b.excerpt}</p>
                    <div className="article-foot">
                      <span>{b.date}</span>
                      <b>पढ़ें →</b>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="page-section" id="work">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Selected work</div>
            <h2>कुछ चीज़ें जो हमने बनाई हैं.</h2>
            <p>Live websites, in-depth guides and digital products — small projects, done properly.</p>
          </div>
          <div className="work-grid">
            {WORK.map((w) => {
              const body = (
                <>
                  <div className="work-img">
                    <img src={w.image} alt={w.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="work-body">
                    <div className="tag">{w.tag}</div>
                    <h3>{w.title}</h3>
                    <p>{w.desc}</p>
                    <span className="text-link">{w.cta} →</span>
                  </div>
                </>
              );
              return w.external ? (
                <a key={w.title} className="work-card" href={w.href} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              ) : (
                <Link key={w.title} className="work-card" to={w.href}>{body}</Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="trust-line">
        <div className="container">
          <span className="label">Trusted by readers & local businesses</span>
          <div className="trust-names">
            <span>HoshiyarEdu</span>
            <span>HoshiyarStock</span>
            <span>Maa Banjari Dham</span>
            <span>Shivchandrika</span>
            <span>VD Public School</span>
            <span>ABC Public School</span>
          </div>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <div className="section-head center">
            <div className="eyebrow">By the numbers</div>
            <h2>Built for readers, creators and small businesses</h2>
          </div>
          <div className="stats">
            <div className="stat"><b>{blogs.length}<em>+</em></b><span>Hindi articles</span></div>
            <div className="stat"><b>{ALL_PRODUCTS.length}</b><span>Digital products</span></div>
            <div className="stat"><b>7</b><span>Live websites</span></div>
            <div className="stat"><b>{CATEGORIES.length}</b><span>Tech categories</span></div>
          </div>
        </div>
      </section>

      <section className="page-section section-soft" id="process">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">How we work</div>
            <h2>Simple process. Clear handover.</h2>
            <p>No confusing jargon and no surprise invoices. You always know what is happening and what comes next.</p>
          </div>
          <div className="process-grid">
            {PROCESS.map((p) => (
              <div className="process-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Why HoshiyarTech</div>
            <h2>Useful work, without the noise.</h2>
          </div>
          <div className="why-grid">
            {WHY.map((w) => (
              <div className="why-card" key={w.title}>
                <div className="why-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section section-soft" id="faq">
        <div className="container">
          <div className="section-head center">
            <div className="eyebrow">FAQs</div>
            <h2>Common questions, straight answers.</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>एक अच्छा digital project बनाना है?</h2>
              <p>
                Website, store, SEO ya AI workflow — pehle 15 minute ki baat karte hain.
                Requirement clear ho jaye, phir hi scope aur price final hota hai.
              </p>
            </div>
            <div className="cta-actions">
              <Link className="btn btn-red" to="/#quote">Get a free quote →</Link>
              <a className="btn btn-outline" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,.35)" }}>
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
