import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SEED_BLOGS } from "../src/lib/seed.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE = "https://hoshiyartech.in";
const today = new Date().toISOString().slice(0, 10);

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const latest =
  SEED_BLOGS.map((b) => b.date || today)
    .filter(Boolean)
    .sort()
    .pop() || today;

const urls = [
  { loc: `${BASE}/`, lastmod: latest, changefreq: "daily", priority: "1.0" },
  { loc: `${BASE}/store`, lastmod: today, changefreq: "weekly", priority: "0.9" },
  {
    loc: `${BASE}/store/damdar-fitness`,
    lastmod: today,
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    loc: `${BASE}/store/swasth-jeevan-ke-sutra`,
    lastmod: today,
    changefreq: "weekly",
    priority: "0.9",
  },
  { loc: `${BASE}/company`, lastmod: latest, changefreq: "weekly", priority: "0.6" },
  { loc: `${BASE}/contact`, lastmod: today, changefreq: "monthly", priority: "0.4" },
  { loc: `${BASE}/locator`, lastmod: today, changefreq: "monthly", priority: "0.5" },
  { loc: `${BASE}/privacy`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  { loc: `${BASE}/terms`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  { loc: `${BASE}/refund`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  { loc: `${BASE}/license`, lastmod: today, changefreq: "yearly", priority: "0.3" },
  ...[...SEED_BLOGS]
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
    .map((b) => ({
      loc: `${BASE}/post/${esc(b.slug || b.id)}`,
      lastmod: b.date || today,
      changefreq: "monthly",
      priority: "0.8",
    })),
];

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
    )
    .join("\n") +
  `\n</urlset>\n`;

writeFileSync(join(__dirname, "..", "public", "sitemap.xml"), xml, "utf8");
console.log(`sitemap: ${urls.length} urls (${SEED_BLOGS.length} posts)`);
