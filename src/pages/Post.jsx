import { useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { renderMarkdown } from "../lib/markdown";
import { useAuth } from "../lib/auth";

const SITE = "https://hoshiyartech.in";
const DEFAULT_DESC =
  "HoshiyarTech — Technology को अंदर से समझें. AI, Mobile, Car, Tractor, Computer aur har technology aasaan Hindi me. Har hafte naye articles.";

function setMeta(attr, key, content) {
  const sel = attr === "property" ? `meta[property="${key}"]` : `meta[name="${key}"]`;
  let el = document.querySelector(sel);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function Post({ blogs, onDelete }) {
  const { id } = useParams();
  const nav = useNavigate();
  const { isAdmin } = useAuth();
  const blog = blogs.find((b) => b.id === id || b.slug === id);

  useEffect(() => {
    if (!blog) return;
    const url = `${SITE}/post/${blog.slug || blog.id}`;
    const img = blog.image
      ? (blog.image.startsWith("http") ? blog.image : `${SITE}${blog.image}`)
      : `${SITE}/logo.jpg`;
    const desc = blog.excerpt || blog.title;

    document.title = `${blog.seoTitle || blog.title} — HoshiyarTech`;
    setMeta("name", "description", desc);
    setMeta("name", "keywords", (blog.tags || []).join(", "));
    setCanonical(url);
    setMeta("property", "og:type", "article");
    setMeta("property", "og:url", url);
    setMeta("property", "og:title", blog.title);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:image", img);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", blog.title);
    setMeta("name", "twitter:description", desc);
    setMeta("name", "twitter:image", img);

    const article = {
      "@type": "Article",
      headline: blog.title,
      description: desc,
      image: [img],
      author: { "@type": "Organization", name: blog.author || "HoshiyarTech" },
      publisher: { "@type": "Organization", name: "HoshiyarTech" },
      datePublished: blog.date,
      dateModified: blog.date,
      mainEntityOfPage: url,
    };
    const graph = [article];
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
    let ld = document.getElementById("post-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "post-jsonld";
      ld.type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });

    return () => {
      document.title = "Hoshiyar Tech — Technology को अंदर से समझें";
      setMeta("name", "description", DEFAULT_DESC);
      const old = document.getElementById("post-jsonld");
      if (old) old.remove();
    };
  }, [blog]);

  if (!blog) {
    return (
      <div className="container narrow center-box">
        <h2>Article nahi mila 😕</h2>
        <Link className="btn btn-ghost" to="/">← Home wapas</Link>
      </div>
    );
  }

  return (
    <div className="container narrow">
      <br />
      <Link className="back" to="/">← Sab articles</Link>
      <div className="post-head">
        <div className="card-cat">{blog.category} • {blog.readTime} min • {blog.date}</div>
        <h1>{blog.title}</h1>
        <div className="meta"><div className="dot">{(blog.author || "H")[0]}</div><span>{blog.author}</span></div>
        {blog.image ? (
          <figure className="post-fig">
            <img className="post-img" src={blog.image} alt={blog.imageAlt || blog.title} />
            {blog.imageCredit && <figcaption>{blog.imageCredit}</figcaption>}
          </figure>
        ) : (
          <div className="post-cover">{blog.cover || "📝"}</div>
        )}
      </div>
      <article className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(blog.content) }} />
      <div className="tags"> {(blog.tags || []).map((t) => <span key={t} className="tag">#{t}</span>)}</div>
      {isAdmin && (
        <div className="post-admin">
          <button className="btn btn-ghost btn-small" onClick={() => nav(`/edit/${blog.id}`)}>✏️ Edit</button>
          <button className="btn btn-danger btn-small" onClick={() => {
            if (confirm("Pakka delete karna hai?")) { onDelete(blog.id); nav("/"); }
          }}>🗑️ Delete</button>
        </div>
      )}
    </div>
  );
}
