import { useState } from "react";
import { Link } from "react-router-dom";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../lib/firebase";
import { ALL_PRODUCTS, STORE } from "../lib/storePage";
import { CONTACT } from "../lib/company";
import { InstagramIcon, ShoppingBagIcon } from "../components/Icons";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function LaunchForm({ compact }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done | fallback | error
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setState("error");
      setMsg("Please enter a valid email address.");
      return;
    }
    setState("sending");
    setMsg("");
    try {
      if (!db) throw new Error("db-not-ready");
      await addDoc(collection(db, "waitlist"), {
        email: value,
        date: new Date().toISOString(),
        source: "store-launch",
      });
      try { localStorage.setItem("ht_waitlist_email", value); } catch {}
      setState("done");
    } catch {
      // Firestore unavailable / rules not deployed — email fallback
      try { localStorage.setItem("ht_waitlist_email", value); } catch {}
      setState("fallback");
      setMsg(value);
    }
  }

  if (state === "done") {
    return (
      <div className="store-success">
        <b>✅ You're on the list!</b>
        <span>We'll email you when the next product drops.</span>
      </div>
    );
  }

  return (
    <div className={compact ? "store-form compact" : "store-form"}>
      <form onSubmit={submit} noValidate>
        <input
          type="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state !== "idle") setState("idle"); }}
          aria-label="Email address"
          disabled={state === "sending"}
        />
        <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Adding…" : "Notify me"}
        </button>
      </form>
      {state === "error" && <p className="store-msg err">{msg}</p>}
      {state === "fallback" && (
        <p className="store-msg">
          Please send us a quick email instead:{" "}
          <a href={`mailto:info@hoshiyartech.in?subject=Store%20updates&body=Please%20add%20me%20to%20the%20store%20updates%20list.%0AEmail%3A%20${encodeURIComponent(msg)}`}>
            info@hoshiyartech.in
          </a>
        </p>
      )}
      <p className="store-note">Product updates only. No spam, unsubscribe anytime.</p>
    </div>
  );
}

function ProductRow({ product }) {
  const ready = /^https?:\/\//i.test(product.checkoutUrl || "");
  const thumb = product.banner || product.image;
  const isPage =
    product.category === "Digital ebook" ||
    product.category === "Digital planner (PDF)";
  const isSquare = product.previewAspect === "square";
  const previewClass = isSquare ? "is-square" : isPage ? "is-page" : "is-wide";
  const previewW = isSquare ? 1080 : isPage ? 900 : 1100;
  const previewH = isSquare ? 1080 : isPage ? 1165 : 620;

  return (
    <article className="product-row" id={product.id}>
      <div className="product-thumb">
        <img src={thumb} alt={product.alt} width="1200" height="675" loading="lazy" />
        <span className="product-badge">
          {ready ? "Instant download" : product.badge}
        </span>
      </div>

      <div className="product-info">
        <div className="product-top">
          <div className="product-heading">
            <span className="product-cat">{product.category}</span>
            <h3>{product.name}</h3>
            {product.nameEn ? <p className="product-sub">{product.nameEn}</p> : null}
          </div>
          <div className="product-price">
            <b>₹{product.price}</b>
            {product.compareAtPrice ? <s>₹{product.compareAtPrice}</s> : null}
            <span>one-time</span>
          </div>
        </div>

        <p className="product-tagline">{product.tagline}</p>
        <p className="product-desc">{product.description}</p>

        {product.previews?.length ? (
          <div className="product-previews">
            <div className="product-preview-strip">
              {product.previews.map((p) => (
                <a
                  key={p.src}
                  className={`product-preview-thumb ${previewClass}`}
                  href={p.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Preview ${p.label} — open full size`}
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    width={previewW}
                    height={previewH}
                    loading="lazy"
                  />
                  <span>{p.label}</span>
                </a>
              ))}
            </div>
            <p className="product-preview-note">
              👆 {isPage ? "4 sample pages" : "4 sample designs"} — click to view full size.
              Full product me sab pages/designs milenge.
            </p>
          </div>
        ) : null}

        <ul className="product-includes">
          {product.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="product-buy">
          {ready ? (
            <a
              className="btn btn-primary"
              href={product.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {product.buyCta || "Buy now"} — ₹{product.price}
            </a>
          ) : (
            <a className="btn btn-primary" href="#updates">
              {product.cta || "Get updates"}
            </a>
          )}
          {product.landingUrl ? (
            <a className="btn btn-ghost" href={product.landingUrl}>
              Full details &amp; preview
            </a>
          ) : null}
          <a
            className="btn btn-ghost"
            href={`mailto:info@hoshiyartech.in?subject=Question%20about%20${encodeURIComponent(product.name)}`}
          >
            Ask a question
          </a>
        </div>

        <details className="product-details">
          <summary>Specifications &amp; delivery</summary>
          <dl className="product-specs">
            {product.specs
              .filter((s) => s.label !== "Price")
              .map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
          </dl>
          <p className="product-note">
            Instant delivery to your email · Secure Payhip checkout · Digital product,
            no shipping.
          </p>
        </details>
      </div>
    </article>
  );
}

export default function Store() {
  return (
    <div className="store-page">
      <div className="container">
        <section className="store-intro">
          <span className="store-eyebrow"><ShoppingBagIcon size={14} /> {STORE.eyebrow}</span>
          <h1>{STORE.title}</h1>
          <p className="store-lead">{STORE.subtitle}</p>
          <div className="store-actions">
            <a className="btn btn-primary" href="#products">
              Browse all products
            </a>
            <a
              className="btn btn-ghost"
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon size={16} /> Follow {CONTACT.instagramHandle}
            </a>
          </div>
          <div className="store-stats">
            {STORE.stats.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="store-sec" id="products">
          <div className="store-sec-head">
            <div>
              <span className="store-eyebrow">All products</span>
              <h2>Everything in the HoshiyarTech store</h2>
            </div>
            <p>
              {ALL_PRODUCTS.length} digital products. Instant download. Secure Payhip
              checkout.
            </p>
          </div>

          <div className="product-list">
            {ALL_PRODUCTS.map((product) => (
              <ProductRow key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="store-cta" id="updates">
          <div>
            <span className="store-cta-tag">Launch list</span>
            <h2>Get new product updates</h2>
            <p>Be first to know when the next guide or template drops. No spam.</p>
          </div>
          <LaunchForm compact />
        </section>

        <p className="store-back">
          <Link to="/">← Back to all articles</Link>
        </p>
      </div>
    </div>
  );
}
