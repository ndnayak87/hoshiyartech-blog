import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CONTACT } from "../lib/company";
import { SERVICE_AREAS, distanceKm } from "../lib/locations";

const BASE = SERVICE_AREAS[0];

function fmtKm(n) {
  if (!Number.isFinite(n)) return "";
  if (n < 1) return "under 1 km";
  return `${Math.round(n)} km`;
}

export default function Locator() {
  const [activeId, setActiveId] = useState(BASE.id);
  const [query, setQuery] = useState("");
  const [userLoc, setUserLoc] = useState(null);
  const [geoState, setGeoState] = useState("idle"); // idle | loading | ok | error

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_AREAS.map((area) => ({
      ...area,
      distance: distanceKm(userLoc || BASE, area),
    }))
      .filter(
        (area) =>
          !q ||
          `${area.name} ${area.type} ${area.address}`.toLowerCase().includes(q)
      )
      .sort((a, b) => a.distance - b.distance);
  }, [query, userLoc]);

  const active = items.find((a) => a.id === activeId) || items[0] || SERVICE_AREAS[0];
  const mapSrc = `https://www.google.com/maps?q=${active.lat},${active.lng}&z=13&output=embed`;
  const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${active.lat},${active.lng}`;
  const origin = userLoc ? "you" : "Tilda";

  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      setGeoState("error");
      return;
    }
    setGeoState("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoState("ok");
      },
      () => setGeoState("error"),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  }

  return (
    <div className="loc-page">
      <div className="container">
        <nav className="legal-crumb">
          <Link to="/">HoshiyarTech</Link> <span>/</span> <span>Service areas</span>
        </nav>

        <section className="loc-hero">
          <span className="store-eyebrow">📍 Service Area Locator</span>
          <h1>Find HoshiyarTech near you</h1>
          <p className="store-lead">
            Based in <b>Tilda, Raipur</b> — we work on-site across Raipur district and
            remotely across India. Pick an area to see the map and get directions.
          </p>
          <div className="loc-hero-actions">
            <button
              className="btn btn-primary"
              type="button"
              onClick={useMyLocation}
              disabled={geoState === "loading"}
            >
              {geoState === "loading" ? "⏳ Locating…" : "📍 Use my location"}
            </button>
            <a
              className="btn btn-ghost"
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp us
            </a>
          </div>
          {geoState === "ok" && (
            <p className="loc-geo-msg ok">
              📍 Sorted by your location — nearest area sabse upar hai.
            </p>
          )}
          {geoState === "error" && (
            <p className="loc-geo-msg err">
              Location access nahi mila. List se area chun lo — map phir bhi kaam karega.
            </p>
          )}
        </section>

        <div className="loc-layout">
          <aside className="loc-list">
            <label className="sr-only" htmlFor="loc-search">
              Area search
            </label>
            <input
              id="loc-search"
              className="loc-search"
              type="search"
              placeholder="🔍 Area ya city search karo…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <div className="loc-items">
              {items.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  className={`loc-item${active.id === area.id ? " active" : ""}`}
                  onClick={() => setActiveId(area.id)}
                  aria-pressed={active.id === area.id}
                >
                  <span className="loc-pin" aria-hidden="true">📍</span>
                  <span className="loc-info">
                    <b>{area.name}</b>
                    <small>
                      {area.type} · {fmtKm(area.distance)} from {origin}
                    </small>
                    <small className="loc-addr">{area.address}</small>
                  </span>
                </button>
              ))}
              {items.length === 0 && (
                <p className="loc-empty">Koi area nahi mila — doosra naam try karo.</p>
              )}
            </div>
          </aside>

          <div className="loc-map-wrap">
            <div className="loc-map-head">
              <div>
                <b>{active.name}</b>
                <small>{active.address}</small>
              </div>
              <a
                className="btn btn-primary btn-small"
                href={dirUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                🧭 Directions
              </a>
            </div>

            <div className="loc-map">
              <iframe
                key={active.id}
                title={`Map — ${active.name}`}
                src={mapSrc}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="loc-facts">
              <span>
                📞 <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
              </span>
              <span>
                ✉️ <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </span>
              <span>💬 Usually replies within 1 business day</span>
            </div>

            <p className="loc-area-note">ℹ️ {active.note}</p>
          </div>
        </div>

        <div className="loc-note">
          <b>Demo locator:</b> ye sample service areas hain. Client version me unke
          actual branches, verified addresses aur opening hours aate hain. Map embed
          free hai — koi API key ya billing nahi.
        </div>

        <p className="store-back">
          <Link to="/">← Back to all articles</Link>
          <span className="loc-back-sep">·</span>
          <Link to="/contact">Contact us →</Link>
        </p>
      </div>
    </div>
  );
}
