/**
 * Post-build prerender: dist/ me har post ka apna static HTML page banata hai
 * (sahi title, description, canonical, OG/Twitter tags, JSON-LD + article content),
 * saath me /company page aur homepage par saare articles ke links.
 *
 * Zaroori: firebase.json me "cleanUrls": true hona chahiye taki
 * /post/<slug> request /post/<slug>.html se serve ho.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { CATEGORIES, SEED_BLOGS } from "../src/lib/seed.js";
import {
  CONTACT,
  FAQ as COMPANY_FAQ,
  PROJECTS,
  SERVICES as COMPANY_SERVICES,
  WHY,
} from "../src/lib/company.js";
import { ALL_PRODUCTS, PRODUCTS, STORE } from "../src/lib/storePage.js";
import { SERVICE_AREAS, distanceKm } from "../src/lib/locations.js";
import { LEGAL, UPDATED } from "../src/lib/legal.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");
const BASE = "https://hoshiyartech.in";

// Google ko batata hai ki HoshiyarTech ek local business hai (Raipur, CG).
const BUSINESS = {
  "@type": "ProfessionalService",
  "@id": `${BASE}/#business`,
  name: "HoshiyarTech",
  url: `${BASE}/`,
  image: `${BASE}/logo.jpg`,
  logo: `${BASE}/logo-256.webp`,
  description:
    "HoshiyarTech — Tilda, Raipur (Chhattisgarh) based web development, mobile app, domain-hosting " +
    "and SEO services, plus a Hindi technology blog.",
  telephone: CONTACT.phoneRaw,
  email: CONTACT.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tilda",
    addressLocality: "Raipur",
    addressRegion: "Chhattisgarh",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Raipur" },
    { "@type": "State", name: "Chhattisgarh" },
    { "@type": "Country", name: "India" },
  ],
  sameAs: [CONTACT.instagram, CONTACT.facebook, CONTACT.youtube],
  knowsAbout: [
    "Website development",
    "Mobile app development",
    "SEO",
    "Domain and hosting",
    "React",
    "Firebase",
  ],
};

const SOCIAL_HTML =
  `<a href="${CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp" style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;background:#25d366;color:#fff"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.22.84.86-3.14-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.7 8.23 8.24 0 4.54-3.7 8.23-8.24 8.23z"/></svg></a>` +
  `<a href="${CONTACT.instagram}" target="_blank" rel="noopener" aria-label="Instagram" style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;background:linear-gradient(45deg,#f09433,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888);color:#fff"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>` +
  `<a href="${CONTACT.facebook}" target="_blank" rel="noopener" aria-label="Facebook" style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;background:#1877f2;color:#fff"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg></a>` +
  `<a href="${CONTACT.youtube}" target="_blank" rel="noopener" aria-label="YouTube" style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;background:#ff0000;color:#fff"><svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a>` +
  `<span title="Telegram — link coming soon" aria-label="Telegram (link coming soon)" style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:8px;background:#229ed9;color:#fff"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg></span>`;

const FOOTER_HTML =
  `<footer class="footer">` +
  `<div class="container footer-grid">` +
  `<div class="footer-brand">` +
  `<a href="/company" title="About HoshiyarTech"><b>Hoshiyar <span>Tech</span></b></a>` +
  `<p>Practical technology guides, digital products and web solutions from Tilda, Raipur, Chhattisgarh. Hindi-first, useful and easy to understand.</p>` +
  `<span class="footer-badge">Udyam Registered · MSME</span>` +
  `<div class="footer-social">${SOCIAL_HTML}</div>` +
  `</div>` +
  `<div class="footer-col"><h4>Explore</h4>` +
  `<a href="/#articles">Articles</a><a href="/store">Digital Store</a><a href="/company">About us</a><a href="/locator">Service areas</a><a href="/contact">Contact</a>` +
  `</div>` +
  `<div class="footer-col"><h4>Services</h4>` +
  `<a href="/#services">Website development</a><a href="/#services">Digital store setup</a><a href="/#services">SEO &amp; content</a><a href="/#services">AI &amp; automation</a><a href="/#quote">Free quote</a>` +
  `</div>` +
  `<div class="footer-col"><h4>Legal</h4>` +
  `<a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/refund">Refund</a><a href="/license">License</a><a href="/login">Admin</a>` +
  `</div>` +
  `</div>` +
  `<div class="container footer-bottom">` +
  `<span>© ${new Date().getFullYear()} HoshiyarTech. All rights reserved.</span>` +
  `<span><a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a> · <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></span>` +
  `</div></footer>`;

const HEADER_HTML =
  `<div class="top-strip"><div class="container">` +
  `<span>📍 Tilda, Raipur, Chhattisgarh · <b>Hindi-first technology media</b></span>` +
  `<div class="top-links">` +
  `<a href="tel:${CONTACT.phoneRaw}">📞 ${CONTACT.phone}</a>` +
  `<a class="hide-mobile" href="mailto:${CONTACT.email}">✉️ ${CONTACT.email}</a>` +
  `<a href="/login">Admin Login</a>` +
  `</div></div></div>` +
  `<header class="header"><div class="nav">` +
  `<a href="/" class="brand">` +
  `<img src="/logo-256.webp" alt="Hoshiyar Tech" width="40" height="40" />` +
  `<div class="brand-name">Hoshiyar <span>Tech</span>` +
  `<small>Technology को अंदर से समझें</small></div></a>` +
  `<nav class="nav-links">` +
  `<a href="/#services">Services</a><a href="/#articles">Articles</a><a href="/#work">Work</a>` +
  `<a href="/#process">Process</a><a href="/#faq">FAQs</a><a href="/store">Store</a>` +
  `<a href="/company">Company</a><a href="/contact">Contact</a>` +
  `</nav>` +
  `<div class="nav-actions">` +
  `<a class="btn btn-outline" href="/store">🛍️ Store</a>` +
  `<a class="btn btn-green" href="${CONTACT.whatsapp}" target="_blank" rel="noopener">💬 WhatsApp</a>` +
  `<a class="btn btn-red" href="/#quote">Free Quote</a>` +
  `</div></div></header>`;

marked.setOptions({ breaks: true, gfm: true });

const escapeHtml = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const attr = (s) => escapeHtml(s).replace(/"/g, "&quot;");

const template = readFileSync(join(DIST, "index.html"), "utf8");

function replaceOnce(html, re, value) {
  if (!re.test(html)) throw new Error("prerender: pattern not found -> " + re);
  return html.replace(re, value);
}

const metaRe = (key, isProp) =>
  new RegExp(`<meta ${isProp ? "property" : "name"}="${key}" content="[^"]*"\\s*\\/>`);

/**
 * Template ki head ko page-specific values se badalta hai.
 * graph = null hone par JSON-LD nahi lagta.
 */
function buildPage({ title, desc, keywords, url, img, body, graph, published, ogType }) {
  let html = template;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = replaceOnce(
    html,
    metaRe("description"),
    `<meta name="description" content="${attr(desc)}" />`
  );
  if (keywords) {
    html = replaceOnce(
      html,
      metaRe("keywords"),
      `<meta name="keywords" content="${attr(keywords)}" />`
    );
  }
  html = replaceOnce(
    html,
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${attr(url)}" />`
  );
  html = replaceOnce(
    html,
    metaRe("og:type", true),
    `<meta property="og:type" content="${ogType || (graph ? "article" : "website")}" />`
  );
  html = replaceOnce(html, metaRe("og:title", true), `<meta property="og:title" content="${attr(title)}" />`);
  html = replaceOnce(
    html,
    metaRe("og:description", true),
    `<meta property="og:description" content="${attr(desc)}" />`
  );
  html = replaceOnce(html, metaRe("og:url", true), `<meta property="og:url" content="${attr(url)}" />`);
  html = replaceOnce(html, metaRe("og:image", true), `<meta property="og:image" content="${attr(img)}" />`);
  html = replaceOnce(
    html,
    metaRe("twitter:title"),
    `<meta name="twitter:title" content="${attr(title)}" />`
  );
  html = replaceOnce(
    html,
    metaRe("twitter:description"),
    `<meta name="twitter:description" content="${attr(desc)}" />`
  );
  html = replaceOnce(
    html,
    metaRe("twitter:image"),
    `<meta name="twitter:image" content="${attr(img)}" />`
  );

  let extra = "";
  if (published) {
    extra += `<meta property="article:published_time" content="${attr(published)}" />\n`;
  }
  if (graph) {
    const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
      /</g,
      "\\u003c"
    );
    extra += `<script type="application/ld+json">${ld}</script>\n`;
  }
  if (extra) {
    html = replaceOnce(html, /<\/head>/, `${extra}  </head>`);
  }

  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${HEADER_HTML}${body}${FOOTER_HTML}</div>`);
  return html;
}

// ---------------------------------------------------------------- post pages
const keys = new Set();
let count = 0;
for (const blog of SEED_BLOGS) {
  const key = blog.slug || blog.id;
  if (!key || keys.has(key)) continue;
  keys.add(key);

  const url = `${BASE}/post/${key}`;
  const desc = blog.excerpt || blog.title;
  const img = blog.image
    ? blog.image.startsWith("http")
      ? blog.image
      : BASE + blog.image
    : `${BASE}/logo.jpg`;

  const graph = [
    {
      "@type": "Article",
      headline: blog.title,
      description: desc,
      image: [img],
      author: { "@type": "Organization", name: blog.author || "HoshiyarTech" },
      publisher: { "@type": "Organization", name: "HoshiyarTech" },
      datePublished: blog.date,
      dateModified: blog.date,
      mainEntityOfPage: url,
    },
  ];
  if (Array.isArray(blog.faq) && blog.faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: blog.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  const body =
    `<div class="container narrow">` +
    `<br />` +
    `<a class="back" href="/">← Sab articles</a>` +
    `<div class="post-head">` +
    `<div class="card-cat">${escapeHtml(blog.category || "Tech")} • ${blog.readTime || 5} min • ${escapeHtml(blog.date || "")}</div>` +
    `<h1>${escapeHtml(blog.title)}</h1>` +
    `<div class="meta"><div class="dot">${escapeHtml((blog.author || "H")[0])}</div>` +
    `<span>${escapeHtml(blog.author || "HoshiyarTech")}</span></div>` +
    (blog.image
      ? `<figure class="post-fig">` +
        `<img class="post-img" src="${attr(blog.image)}" alt="${attr(blog.imageAlt || blog.title)}" />` +
        (blog.imageCredit ? `<figcaption>${escapeHtml(blog.imageCredit)}</figcaption>` : "") +
        `</figure>`
      : `<div class="post-cover">${escapeHtml(blog.cover || "📝")}</div>`) +
    `</div>` +
    `<article class="md">${marked.parse(blog.content || "")}</article>` +
    `<div class="tags">` +
    (blog.tags || []).map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join(" ") +
    `</div>` +
    `</div>`;

  const html = buildPage({
    title: `${blog.seoTitle || blog.title} — HoshiyarTech`,
    desc,
    keywords: (blog.tags || []).join(", "),
    url,
    img,
    body,
    graph,
    published: blog.date,
  });

  mkdirSync(join(DIST, "post"), { recursive: true });
  writeFileSync(join(DIST, "post", `${key}.html`), html, "utf8");
  count += 1;
}

// ------------------------------------------------------------- company page
const companyBody =
  `<div class="wrap">` +
  `<h1>HoshiyarTech — Technology समझते हैं, और बनाते भी हैं।</h1>` +
  `<p><b>HoshiyarTech</b> ek Hindi technology blog aur digital studio hai (Tilda, Raipur, Chhattisgarh). ` +
  `Hum websites, mobile apps, hosting aur SEO sambhalte hain — simple process, saaf communication ` +
  `aur kaam ke baad bhi support.</p>` +
  `<ul><li>Udyam Registered (MSME)</li><li>Hindi + English support</li>` +
  `<li>Direct developer contact</li></ul>` +
  `<h2>💼 Hum kya banate hain</h2><ul>` +
  COMPANY_SERVICES.map(
    (s) => `<li><b>${s.emoji} ${escapeHtml(s.title)}</b> — ${escapeHtml(s.desc)}</li>`
  ).join("") +
  `</ul>` +
  `<h2>🏆 Our Work — Hamare Live Projects</h2><ul>` +
  PROJECTS.map(
    (p) =>
      `<li><a href="${attr(p.url)}">${p.emoji} ${escapeHtml(p.title)}</a> — ` +
      `${escapeHtml(p.desc)} <b>(Live)</b><br>` +
      `<img src="${attr(p.image)}" alt="${attr(p.title + " — HoshiyarTech project")}" ` +
      `width="640" height="360" style="max-width:100%;height:auto;border-radius:12px;margin-top:8px" />` +
      `</li>`
  ).join("") +
  `</ul>` +
  `<h2>📊 Numbers</h2><ul>` +
  `<li>5+ Live Websites</li><li>${SEED_BLOGS.length} Hindi Articles</li>` +
  `<li>${CATEGORIES.length} Technology Categories</li>` +
  `<li>${COMPANY_SERVICES.length} Core Services</li></ul>` +
  `<h2>✅ Kyun HoshiyarTech?</h2><ul>` +
  WHY.map((w) => `<li><b>${w.icon} ${escapeHtml(w.title)}</b> — ${escapeHtml(w.desc)}</li>`).join("") +
  `</ul>` +
  `<h2>📞 Connect</h2>` +
  `<p><a href="tel:${attr(CONTACT.phoneRaw)}">📞 ${escapeHtml(CONTACT.phone)}</a> · ` +
  `<a href="mailto:${attr(CONTACT.email)}">✉️ ${escapeHtml(CONTACT.email)}</a></p>` +
  `<p>📍 ${escapeHtml(CONTACT.address)}</p>` +
  `<p>🏛️ ${escapeHtml(CONTACT.registration)}</p>` +
  `<h2>❓ Aksar puche jaane wale sawaal</h2>` +
  COMPANY_FAQ.map(
    (f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`
  ).join("") +
  `<p><a href="/">← Wapas articles par</a></p>` +
  `</div>`;

const companyGraph = [
  BUSINESS,
  {
    "@type": "FAQPage",
    mainEntity: COMPANY_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

writeFileSync(
  join(DIST, "company.html"),
  buildPage({
    title: `HoshiyarTech — Company, Services & Our Work | Website, App, SEO (Raipur)`,
    desc:
      "HoshiyarTech, Tilda, Raipur (Chhattisgarh) — Hindi technology blog aur digital solutions company. " +
      "Website development, mobile app, domain-hosting aur SEO. Hamare banaye projects aur " +
      SEED_BLOGS.length +
      " Hindi articles dekhein.",
    keywords: "HoshiyarTech, website development Raipur, mobile app company Chhattisgarh, SEO services Raipur, Hindi technology blog",
    url: `${BASE}/company`,
    img: `${BASE}/logo.jpg`,
    body: companyBody,
    graph: companyGraph,
    ogType: "website",
  }),
  "utf8"
);

// --------------------------------------------------------------- store page
const money = (amount, currency = "INR") =>
  amount === null || amount === undefined || amount === ""
    ? ""
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }).format(amount);

const checkoutFor = (product) => String(product.checkoutUrl || "").trim();
const checkoutReady = (product) => /^https?:\/\//i.test(checkoutFor(product));

const storeProductHtml = (product) => {
  const url = checkoutFor(product);
  const ready = checkoutReady(product);
  const price = money(product.price, product.currency);
  const compare = money(product.compareAtPrice, product.currency);
  const includes = product.includes
    .map((i) => `<li>${escapeHtml(i)}</li>`)
    .join("");
  const specs = product.specs
    .filter((s) => s.label !== "Price")
    .map(
      (s) =>
        `<div><dt>${escapeHtml(s.label)}</dt><dd>${escapeHtml(s.value)}</dd></div>`
    )
    .join("");
  const isPage =
    product.category === "Digital ebook" ||
    product.category === "Digital planner (PDF)";
  const isSquare = product.previewAspect === "square";
  const previewClass = isSquare ? "is-square" : isPage ? "is-page" : "is-wide";
  const previewW = isSquare ? 1080 : isPage ? 900 : 1100;
  const previewH = isSquare ? 1080 : isPage ? 1165 : 620;
  const previews = (product.previews || [])
    .map(
      (p) =>
        `<a class="product-preview-thumb ${previewClass}" ` +
        `href="${attr(p.src)}" target="_blank" rel="noopener" aria-label="Preview ${attr(p.label)} — open full size">` +
        `<img src="${attr(p.src)}" alt="${attr(p.alt)}" width="${previewW}" height="${previewH}" loading="lazy" />` +
        `<span>${escapeHtml(p.label)}</span></a>`
    )
    .join("");

  return (
    `<article class="product-row" id="${attr(product.id)}">` +
    `<div class="product-thumb">` +
    `<img src="${attr(product.banner || product.image)}" alt="${attr(product.alt)}" width="1200" height="675" loading="lazy" />` +
    `<span class="product-badge">${ready ? "Instant download" : escapeHtml(product.badge)}</span>` +
    `</div>` +
    `<div class="product-info">` +
    `<div class="product-top">` +
    `<div class="product-heading">` +
    `<span class="product-cat">${escapeHtml(product.category)}</span>` +
    `<h3>${escapeHtml(product.name)}</h3>` +
    (product.nameEn ? `<p class="product-sub">${escapeHtml(product.nameEn)}</p>` : "") +
    `</div>` +
    `<div class="product-price"><b>${escapeHtml(price)}</b>` +
    (compare ? `<s>${escapeHtml(compare)}</s>` : "") +
    `<span>one-time</span></div>` +
    `</div>` +
    `<p class="product-tagline">${escapeHtml(product.tagline)}</p>` +
    `<p class="product-desc">${escapeHtml(product.description)}</p>` +
    (previews
      ? `<div class="product-previews"><div class="product-preview-strip">${previews}</div>` +
        `<p class="product-preview-note">👆 ${
          isPage ? "4 sample pages" : "4 sample designs"
        } — click to view full size. Full product me sab pages/designs milenge.</p></div>`
      : "") +
    `<ul class="product-includes">${includes}</ul>` +
    `<div class="product-buy">` +
    (ready
      ? `<a class="btn btn-primary" href="${attr(url)}">${escapeHtml(product.buyCta)} — ${escapeHtml(price)}</a>`
      : `<a class="btn btn-primary" href="#updates">${escapeHtml(product.cta)}</a>`) +
    (product.landingUrl
      ? `<a class="btn btn-ghost" href="${attr(product.landingUrl)}">Full details &amp; preview</a>`
      : "") +
    `<a class="btn btn-ghost" href="mailto:info@hoshiyartech.in?subject=Question%20about%20${encodeURIComponent(
      product.name
    )}">Ask a question</a>` +
    `</div>` +
    `<details class="product-details"><summary>Specifications &amp; delivery</summary>` +
    `<dl class="product-specs">${specs}</dl>` +
    `<p class="product-note">${
      ready
        ? "Instant delivery to your email · Secure Payhip checkout · Digital product, no shipping."
        : "Checkout opens soon — product updates subscribers get the link first."
    }</p></details>` +
    `</div>` +
    `</article>`
  );
};

const storeBody =
  `<div class="wrap">` +
  `<nav><a href="/">← HoshiyarTech</a></nav>` +
  `<section class="store-intro">` +
  `<span class="store-eyebrow">🛍️ ${escapeHtml(STORE.eyebrow)}</span>` +
  `<h1>${escapeHtml(STORE.title)}</h1>` +
  `<p class="store-lead">${escapeHtml(STORE.subtitle)}</p>` +
  `<div class="store-actions">` +
  `<a class="btn btn-primary" href="#products">Browse all products</a> ` +
  `<a class="btn btn-ghost" href="${attr(CONTACT.instagram)}" target="_blank" rel="noopener">📸 Follow ${escapeHtml(CONTACT.instagramHandle)}</a>` +
  `</div>` +
  `<div class="store-stats">` +
  STORE.stats
    .map(
      (s) =>
        `<div><b>${escapeHtml(s.value)}</b><span>${escapeHtml(s.label)}</span></div>`
    )
    .join("") +
  `</div>` +
  `</section>` +
  `<section class="store-sec" id="products">` +
  `<div class="store-sec-head"><div><span class="store-eyebrow">All products</span>` +
  `<h2>Everything in the HoshiyarTech store</h2></div>` +
  `<p>${ALL_PRODUCTS.length} digital products. Instant download. Secure Payhip checkout.</p></div>` +
  `<div class="product-list">` +
  ALL_PRODUCTS.map(storeProductHtml).join("") +
  `</div>` +
  `</section>` +
  `<p><a href="/">← Back to all articles</a></p>` +
  `</div>`;

const storeGraph = [
  {
    "@type": "WebPage",
    name: "HoshiyarTech Store — 7 Digital Products",
    description: STORE.subtitle,
    url: `${BASE}/store`,
    isPartOf: { "@type": "WebSite", name: "HoshiyarTech", url: `${BASE}/` },
  },
  ...ALL_PRODUCTS.map((p) => ({
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: [`${BASE}${p.banner || p.image}`],
    brand: { "@type": "Brand", name: "HoshiyarTech" },
    category: p.category,
    offers: {
      "@type": "Offer",
      price: String(p.price),
      priceCurrency: p.currency || "INR",
      availability: "https://schema.org/InStock",
      url: p.checkoutUrl || `${BASE}/store#${p.id}`,
    },
  })),
];

writeFileSync(
  join(DIST, "store.html"),
  buildPage({
    title:
      "HoshiyarTech Store — 7 Digital Products (₹30–₹299) | Health Ebook, AI, Finance, Canva, Festive Kit & Planners",
    desc:
      "7 instant-download digital products: स्वस्थ जीवन के सूत्र 58-page Hindi health ebook (₹99 launch), " +
      "AI से कमाई के 50 व्यावहारिक तरीके (₹99), Personal Finance Made Simple (₹99), 30 Canva " +
      "templates (₹30), the Festive Business Growth Kit (₹299 launch / ₹499 regular), and " +
      "Hindi/English digital planners (₹99 each). Secure Payhip checkout.",
    keywords:
      "HoshiyarTech store, Hindi health ebook, family wellness ebook, Hindi digital planner, " +
      "English digital planner, AI ebook Hindi, Personal Finance ebook, Canva templates, festive " +
      "marketing kit, Christmas social media templates, New Year templates, social media templates, " +
      "digital products India",
    url: `${BASE}/store`,
    img: `${BASE}/store/health/health-ebook-banner.webp`,
    body: storeBody,
    graph: storeGraph,
    ogType: "website",
  }),
  "utf8"
);

// ------------------------------------------------------- legal & contact pages
const CONTACT_BODY =
  `<div class="wrap">` +
  `<nav><a href="/">← HoshiyarTech</a></nav>` +
  `<h1>Contact HoshiyarTech</h1>` +
  `<p>Questions about an article, a product or a project? Send us a message — we usually ` +
  `reply within one business day.</p>` +
  `<ul>` +
  `<li>✉️ Email: <a href="mailto:${attr(CONTACT.email)}">${escapeHtml(CONTACT.email)}</a></li>` +
  `<li>📞 Phone / WhatsApp: <a href="tel:${attr(CONTACT.phoneRaw)}">${escapeHtml(CONTACT.phone)}</a></li>` +
  `<li>📍 ${escapeHtml(CONTACT.address)}, India</li>` +
  `<li>📸 Instagram: <a href="${attr(CONTACT.instagram)}" target="_blank" rel="noopener">${escapeHtml(CONTACT.instagramHandle)}</a></li>` +
  `<li>🏛️ ${escapeHtml(CONTACT.registration)}</li>` +
  `</ul>` +
  `<div style="margin:18px 0;border:1px solid #23304f;border-radius:14px;overflow:hidden">` +
  `<iframe title="HoshiyarTech location — Tilda, Raipur, Chhattisgarh" ` +
  `src="https://www.google.com/maps?q=Tilda%2C%20Raipur%2C%20Chhattisgarh&z=13&output=embed" ` +
  `width="100%" height="280" style="border:0;display:block" loading="lazy" ` +
  `referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>` +
  `</div>` +
  `<h2>Product support</h2>` +
  `<p>For help with a purchase, include your order or payment ID and the email used at ` +
  `checkout. Refund requests are handled under the <a href="/refund">Refund Policy</a>.</p>` +
  `<h2>Project enquiries</h2>` +
  `<p>For websites, apps, hosting or SEO, tell us what you need and share any reference ` +
  `sites you like. See our <a href="/company">company page</a> for services and past work.</p>` +
  `</div>`;

writeFileSync(
  join(DIST, "contact.html"),
  buildPage({
    title: "Contact HoshiyarTech — Email, Phone & Support",
    desc:
      "Contact HoshiyarTech for product support, refunds or project enquiries. Email " +
      CONTACT.email +
      " or call " +
      CONTACT.phone +
      ". Based in Tilda, Raipur, Chhattisgarh.",
    keywords: "contact HoshiyarTech, HoshiyarTech support, website development Raipur contact",
    url: `${BASE}/contact`,
    img: `${BASE}/logo.jpg`,
    body: CONTACT_BODY,
    graph: [
      BUSINESS,
      {
        "@type": "ContactPage",
        name: "Contact HoshiyarTech",
        url: `${BASE}/contact`,
        mainEntity: { "@id": `${BASE}/#business` },
      },
    ],
    ogType: "website",
  }),
  "utf8"
);

// ------------------------------------------------------- service area locator
const LOC_BASE = SERVICE_AREAS[0];
const locatorBody =
  `<div class="wrap">` +
  `<nav><a href="/">← HoshiyarTech</a></nav>` +
  `<h1>Find HoshiyarTech near you</h1>` +
  `<p>Based in <b>Tilda, Raipur</b> — on-site across Raipur district, remote across ` +
  `India. Pick an area for the map and directions.</p>` +
  `<ul>` +
  SERVICE_AREAS.map((a) => {
    const km = Math.round(distanceKm(LOC_BASE, a));
    return (
      `<li><b>${escapeHtml(a.name)}</b> — ${escapeHtml(a.address)} ` +
      `(${escapeHtml(a.type)}, ${km} km from Tilda) · ` +
      `<a href="https://www.google.com/maps/dir/?api=1&destination=${a.lat},${a.lng}">Directions</a></li>`
    );
  }).join("") +
  `</ul>` +
  `<div style="margin:18px 0;border:1px solid #23304f;border-radius:14px;overflow:hidden">` +
  `<iframe title="HoshiyarTech service area map — Tilda, Raipur" ` +
  `src="https://www.google.com/maps?q=${LOC_BASE.lat},${LOC_BASE.lng}&z=11&output=embed" ` +
  `width="100%" height="320" style="border:0;display:block" loading="lazy" ` +
  `referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>` +
  `</div>` +
  `<p><a href="tel:${CONTACT.phoneRaw}">${escapeHtml(CONTACT.phone)}</a> · ` +
  `<a href="mailto:${CONTACT.email}">${escapeHtml(CONTACT.email)}</a></p>` +
  `<p><b>Demo locator:</b> sample service areas. Client version me verified branches ` +
  `aur opening hours aate hain.</p>` +
  `</div>`;

writeFileSync(
  join(DIST, "locator.html"),
  buildPage({
    title: "Service Areas — HoshiyarTech (Tilda, Raipur, Chhattisgarh)",
    desc:
      "Find HoshiyarTech service areas around Tilda and Raipur, Chhattisgarh. " +
      "Get map directions or contact us for on-site and remote website, app and SEO work.",
    keywords:
      "HoshiyarTech service area, website developer Tilda, website developer Raipur, " +
      "on-site service Raipur district",
    url: `${BASE}/locator`,
    img: `${BASE}/logo.jpg`,
    body: locatorBody,
    graph: [
      BUSINESS,
      {
        "@type": "WebPage",
        name: "Service Areas — HoshiyarTech",
        url: `${BASE}/locator`,
        mainEntity: { "@id": `${BASE}/#business` },
      },
    ],
    ogType: "website",
  }),
  "utf8"
);

for (const [slug, page] of Object.entries(LEGAL)) {
  const body =
    `<div class="wrap">` +
    `<nav><a href="/">← HoshiyarTech</a></nav>` +
    `<h1>${escapeHtml(page.title)}</h1>` +
    `<p><small>Last updated: ${escapeHtml(UPDATED)}</small></p>` +
    `<p>${escapeHtml(page.intro)}</p>` +
    page.sections
      .map(
        (s) =>
          `<h2>${escapeHtml(s.h)}</h2>` +
          s.p.map((para) => `<p>${escapeHtml(para)}</p>`).join("")
      )
      .join("") +
    `<p>Questions? <a href="/contact">Contact us</a> or email ` +
    `<a href="mailto:${attr(CONTACT.email)}">${escapeHtml(CONTACT.email)}</a>.</p>` +
    `<p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · ` +
    `<a href="/refund">Refund</a> · <a href="/license">License</a></p>` +
    `</div>`;

  writeFileSync(
    join(DIST, `${slug}.html`),
    buildPage({
      title: `${page.title} — HoshiyarTech`,
      desc: page.desc,
      keywords: `HoshiyarTech ${page.title}, digital products policy, Canva templates licence`,
      url: `${BASE}/${slug}`,
      img: `${BASE}/logo.jpg`,
      body,
      graph: [
        {
          "@type": "WebPage",
          name: page.title,
          description: page.desc,
          url: `${BASE}/${slug}`,
          isPartOf: { "@type": "WebSite", name: "HoshiyarTech", url: `${BASE}/` },
        },
      ],
      ogType: "website",
    }),
    "utf8"
  );
}

// ---------------------------------------------------------------- homepage
const sorted = [...SEED_BLOGS].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

// App ke cardThumb() jaisa hi: /cards/<name>-card.webp, warna original image.
function thumb(src) {
  if (!src) return "";
  if (src.startsWith("data:") || src.startsWith("http")) return src;
  const m = src.match(/^(.*)\/([^/]+)\.(webp|jpg|jpeg|png)$/i);
  if (!m) return src;
  const card = `${m[1]}/cards/${m[2]}-card.webp`;
  return existsSync(join(DIST, card.replace(/^\//, ""))) ? card : src;
}

const cards = sorted
  .map((b) => {
    const key = b.slug || b.id;
    const img = b.image ? thumb(b.image) : "";
    return (
      `<a class="article-card" href="/post/${attr(key)}">` +
      `<div class="article-img">` +
      (img
        ? `<img src="${attr(img)}" alt="${attr(b.imageAlt || b.title)}" width="640" height="360" ` +
          `loading="lazy" decoding="async" />`
        : `<div style="display:grid;place-items:center;height:100%;font-size:48px">${escapeHtml(b.cover || "📝")}</div>`) +
      `</div>` +
      `<div class="article-body">` +
      `<div class="article-cat">${escapeHtml(b.category || "Tech")} <span>· ${b.readTime || 5} min read</span></div>` +
      `<h3>${escapeHtml(b.title)}</h3>` +
      `<p>${escapeHtml(b.excerpt || "")}</p>` +
      `<div class="article-foot"><span>${escapeHtml(b.date || "")}</span><b>पढ़ें →</b></div>` +
      `</div></a>`
    );
  })
  .join("");

const HOME_SERVICES = [
  {
    num: "01",
    tag: "Websites",
    title: "Website Design & Development",
    desc: "Fast, mobile-first websites that look good and actually bring enquiries — built with clear structure, not guesswork.",
    points: ["React, Vite or WordPress", "Mobile-first responsive layout", "Speed, SSL and hosting setup"],
    start: "Best for: business sites, portfolios, temple and trust websites.",
  },
  {
    num: "02",
    tag: "Digital commerce",
    title: "Digital Store Setup",
    desc: "Sell ebooks, templates and digital products with a clean storefront, secure checkout and simple delivery.",
    points: ["Product pages and previews", "Payment and delivery flow", "Download and support pages"],
    start: "Best for: creators, coaches and small digital product brands.",
  },
  {
    num: "03",
    tag: "Search growth",
    title: "SEO & Content Systems",
    desc: "Technical SEO, sitemaps, schema and content structure so Google can understand and rank every page.",
    points: ["Meta, canonical and schema", "Sitemap and Search Console", "Hindi content planning"],
    start: "Best for: blogs, local businesses and service websites.",
  },
  {
    num: "04",
    tag: "AI & automation",
    title: "AI & Business Automation",
    desc: "Practical AI workflows and small automations that save time — without adding complicated tools your team will not use.",
    points: ["AI content and research flows", "WhatsApp and form workflows", "Repeat-task automation"],
    start: "Best for: founders and teams doing repetitive digital work.",
  },
];

const HOME_WORK = [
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

const HOME_FAQS = [
  ["Kya HoshiyarTech sirf ek blog hai?", "Nahi. HoshiyarTech par Hindi technology articles ke saath digital products, websites aur SEO/automation services bhi milti hain. Blog readers ke liye hai, aur services un businesses ke liye jo online strong hona chahte hain."],
  ["Website banane me kitna time lagta hai?", "Project ki size par depend karta hai — simple business site 3–7 din, bade project 2–4 hafte. Requirement samajhne ke baad exact timeline aur cost likhit me di jati hai."],
  ["Kya aap purani website ko fast aur SEO-friendly bana sakte hain?", "Haan. Hum existing site ka audit karte hain — page speed, mobile view, meta tags, sitemap aur indexing — phir zaroori sudhaar karte hain."],
  ["Digital products kaise milte hain?", "Store page se product choose karein, checkout complete karein, aur payment ke baad download link email par milta hai. Koi physical shipping nahi hoti."],
  ["Aap kaunse platforms par kaam karte hain?", "React + Vite, static hosting (Firebase/Netlify), WordPress aur custom HTML/CSS. Platform aapki zaroorat ke hisaab se chuna jata hai, trend ke hisaab se nahi."],
  ["Quote ya consultation ke liye kya karna hai?", "Hero form me service, naam aur phone number bhariye — WhatsApp chat khul jayegi. Ya seedha WhatsApp/email par message bhej dijiye. Pehli baat free hai."],
];

const homeServiceCards = HOME_SERVICES.map((s) =>
  `<div class="service-card">` +
  `<div class="service-top"><span class="service-num">${s.num}</span><span class="service-tag">${escapeHtml(s.tag)}</span></div>` +
  `<h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.desc)}</p>` +
  `<ul class="service-list">${s.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>` +
  `<p class="service-start"><b>Starting point:</b> ${escapeHtml(s.start)}</p>` +
  `<a class="text-link" href="/#quote">Get a quote →</a>` +
  `</div>`
).join("");

const homeWorkCards = HOME_WORK.map((w) =>
  `<a class="work-card" href="${attr(w.href)}"${w.external ? ` target="_blank" rel="noopener"` : ""}>` +
  `<div class="work-img"><img src="${attr(w.image)}" alt="${attr(w.title)}" loading="lazy" decoding="async" /></div>` +
  `<div class="work-body"><div class="tag">${escapeHtml(w.tag)}</div><h3>${escapeHtml(w.title)}</h3>` +
  `<p>${escapeHtml(w.desc)}</p><span class="text-link">${escapeHtml(w.cta)} →</span></div></a>`
).join("");

const homeFaqs = HOME_FAQS.map(([q, a]) =>
  `<details class="faq-item"><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`
).join("");

const homeBody =
  `<section class="hero">` +
  `<div class="container hero-grid">` +
  `<div class="hero-copy">` +
  `<div class="eyebrow">Hindi-first technology media · Tilda, Raipur</div>` +
  `<h1>Technology को <span class="red hi">आसान</span> बनाते हैं.</h1>` +
  `<p class="lead">AI, Mobile, Computer, Internet और Digital Business पर practical Hindi guides — plus websites, digital products और content systems for readers and small businesses.</p>` +
  `<div class="hero-checks"><span>✓ Clear scope</span><span>✓ Practical guides</span><span>✓ Complete handover</span></div>` +
  `<div class="hero-actions"><a class="btn btn-red" href="/#articles">Latest articles पढ़ें →</a><a class="btn btn-outline" href="/#quote">Discuss your project</a></div>` +
  `<div class="hero-stats">` +
  `<div class="hero-stat"><b>${sorted.length}</b><span>Hindi articles</span></div>` +
  `<div class="hero-stat"><b>${ALL_PRODUCTS.length}</b><span>Digital products</span></div>` +
  `<div class="hero-stat"><b>7</b><span>Live websites</span></div>` +
  `<div class="hero-stat"><b>${CATEGORIES.length}</b><span>Tech categories</span></div>` +
  `</div>` +
  `<div class="hero-note">Serving readers and businesses across India · Quotes in INR</div>` +
  `</div>` +
  `<div class="quote-card" id="quote">` +
  `<div class="q-eyebrow">Free project quote</div>` +
  `<h2>Apna project discuss करें</h2>` +
  `<p class="q-sub">Short form. Direct WhatsApp reply. No spam, no sales calls.</p>` +
  `<form action="${attr(CONTACT.whatsapp)}" method="get" target="_blank">` +
  `<input type="hidden" name="text" value="Namaste HoshiyarTech! Mujhe project ke baare me baat karni hai." />` +
  `<div class="field"><label for="q-service">What do you need? <em>*</em></label>` +
  `<select id="q-service" name="service" required><option>Website design &amp; development</option><option>Digital store setup</option><option>SEO &amp; content systems</option><option>AI &amp; business automation</option><option>Something else</option></select></div>` +
  `<div class="field"><label for="q-name">Your name <em>*</em></label><input id="q-name" name="name" placeholder="e.g. Rahul Verma" required autocomplete="name" /></div>` +
  `<div class="field"><label for="q-phone">Phone / WhatsApp <em>*</em></label><div class="phone-row"><span class="cc">🇮🇳 +91</span><input id="q-phone" name="phone" type="tel" inputmode="tel" placeholder="98765 43210" required autocomplete="tel" /></div></div>` +
  `<button class="btn btn-red" type="submit">💬 Send on WhatsApp</button>` +
  `<div class="lock">🔒 Your details stay private.</div>` +
  `<div class="fine">By submitting you agree to be contacted about this enquiry. We usually reply within one business day.</div>` +
  `</form></div>` +
  `</div></section>` +

  `<section class="page-section" id="services"><div class="container">` +
  `<div class="section-head"><div class="eyebrow">What we do</div><h2>Content, products and websites — built with purpose.</h2>` +
  `<p>HoshiyarTech is a small, independent studio. We publish useful Hindi technology guides and help readers turn that knowledge into clean digital projects.</p></div>` +
  `<div class="service-grid">${homeServiceCards}</div>` +
  `</div></section>` +

  `<section class="page-section section-soft" id="articles"><div class="container">` +
  `<div class="section-head"><div class="eyebrow">Latest from HoshiyarTech</div><h2>नई Technology, आसान हिंदी में.</h2>` +
  `<p>AI, computers, mobile, cars, internet aur digital business — har topic par practical guides, examples aur honest explanations.</p></div>` +
  `<div class="article-tools">` +
  `<input class="article-search" placeholder="🔍 Article search करें..." aria-label="Search articles" />` +
  `<div class="article-chips"><span class="article-chip active">All</span>${CATEGORIES.map((c) => `<span class="article-chip">${escapeHtml(c)}</span>`).join("")}</div>` +
  `<span class="article-count">${sorted.length} articles</span>` +
  `</div>` +
  `<h2 class="sr-only">Latest Articles</h2>` +
  `<div class="article-grid">${cards}</div>` +
  `</div></section>` +

  `<section class="page-section" id="work"><div class="container">` +
  `<div class="section-head"><div class="eyebrow">Selected work</div><h2>कुछ चीज़ें जो हमने बनाई हैं.</h2>` +
  `<p>Live websites, in-depth guides and digital products — small projects, done properly.</p></div>` +
  `<div class="work-grid">${homeWorkCards}</div>` +
  `</div></section>` +

  `<div class="trust-line"><div class="container"><span class="label">Trusted by readers &amp; local businesses</span>` +
  `<div class="trust-names"><span>HoshiyarEdu</span><span>HoshiyarStock</span><span>Maa Banjari Dham</span><span>Shivchandrika</span><span>VD Public School</span><span>ABC Public School</span></div></div></div>` +

  `<section class="page-section"><div class="container"><div class="section-head center"><div class="eyebrow">By the numbers</div>` +
  `<h2>Built for readers, creators and small businesses</h2></div>` +
  `<div class="stats">` +
  `<div class="stat"><b>${sorted.length}<em>+</em></b><span>Hindi articles</span></div>` +
  `<div class="stat"><b>${ALL_PRODUCTS.length}</b><span>Digital products</span></div>` +
  `<div class="stat"><b>7</b><span>Live websites</span></div>` +
  `<div class="stat"><b>${CATEGORIES.length}</b><span>Tech categories</span></div>` +
  `</div></div></section>` +

  `<section class="page-section section-soft" id="process"><div class="container">` +
  `<div class="section-head"><div class="eyebrow">How we work</div><h2>Simple process. Clear handover.</h2>` +
  `<p>No confusing jargon and no surprise invoices. You always know what is happening and what comes next.</p></div>` +
  `<div class="process-grid">` +
  `<div class="process-card"><h3>Discover</h3><p>A short conversation about your goal, audience and what success should look like.</p></div>` +
  `<div class="process-card"><h3>Plan</h3><p>Clear scope, page list, timeline and price — written down before work starts.</p></div>` +
  `<div class="process-card"><h3>Build</h3><p>Design, content and development with regular previews and simple feedback.</p></div>` +
  `<div class="process-card"><h3>Launch &amp; support</h3><p>Testing, SEO checks, handover and support for the first changes after launch.</p></div>` +
  `</div></div></section>` +

  `<section class="page-section"><div class="container">` +
  `<div class="section-head"><div class="eyebrow">Why HoshiyarTech</div><h2>Useful work, without the noise.</h2></div>` +
  `<div class="why-grid">` +
  `<div class="why-card"><div class="why-icon">⚡</div><h3>Fast and lightweight</h3><p>Static-first builds, optimized images and less JavaScript — pages open quickly even on slow connections.</p></div>` +
  `<div class="why-card"><div class="why-icon">🔍</div><h3>SEO from day one</h3><p>Clean titles, meta tags, canonical URLs, sitemap and structured data on every important page.</p></div>` +
  `<div class="why-card"><div class="why-icon">🛠️</div><h3>Easy to maintain</h3><p>Simple code and a friendly admin flow so adding new content does not need a developer every time.</p></div>` +
  `<div class="why-card"><div class="why-icon">🤝</div><h3>Direct communication</h3><p>You talk to the person doing the work. No call centre, no hidden handoffs, no confusing reports.</p></div>` +
  `</div></div></section>` +

  `<section class="page-section section-soft" id="faq"><div class="container">` +
  `<div class="section-head center"><div class="eyebrow">FAQs</div><h2>Common questions, straight answers.</h2></div>` +
  `<div class="faq-list">${homeFaqs}</div>` +
  `</div></section>` +

  `<section class="page-section"><div class="container"><div class="cta">` +
  `<div><h2>एक अच्छा digital project बनाना है?</h2><p>Website, store, SEO ya AI workflow — pehle 15 minute ki baat karte hain. Requirement clear ho jaye, phir hi scope aur price final hota hai.</p></div>` +
  `<div class="cta-actions"><a class="btn btn-red" href="/#quote">Get a free quote →</a><a class="btn btn-outline" href="${attr(CONTACT.whatsapp)}" target="_blank" rel="noopener" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.35)">💬 WhatsApp</a></div>` +
  `</div></div></section>`;

const homeGraph = [
  {
    "@type": "WebSite",
    "@id": `${BASE}/#website`,
    url: `${BASE}/`,
    name: "HoshiyarTech",
    description:
      "HoshiyarTech — Technology को अंदर से समझें. AI, Mobile, Car, Tractor aur har technology aasaan Hindi me.",
    inLanguage: "hi",
    publisher: { "@id": `${BASE}/#business` },
  },
  BUSINESS,
];

const homeLd =
  `<script type="application/ld+json">` +
  JSON.stringify({ "@context": "https://schema.org", "@graph": homeGraph }).replace(/</g, "\\u003c") +
  `</script>\n`;

writeFileSync(
  join(DIST, "index.html"),
  replaceOnce(
    replaceOnce(
      template,
      /<div id="root"><\/div>/,
      `<div id="root">${HEADER_HTML}${homeBody}${FOOTER_HTML}</div>`
    ),
    /<\/head>/,
    `${homeLd}  </head>`
  ),
  "utf8"
);

console.log(
  `prerender: ${count} post pages + store + company + homepage (${sorted.length} links)`
);
