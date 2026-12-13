import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const KEY = "ht_govardhan_popup_2026";
const SHOW_DELAY = 900; // page khulne ke baad
const VISIBLE_MS = 6500; // itni der dikhega
const EXIT_MS = 500; // fade out

export default function DiwaliPopup() {
  const [mounted, setMounted] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const loc = useLocation();
  const hidden = /^\/(write|edit|admin|login)/.test(loc.pathname);
  const timer = useRef(null);

  const close = useCallback(() => {
    setLeaving(true);
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    timer.current = setTimeout(() => setMounted(false), EXIT_MS);
  }, []);

  useEffect(() => {
    if (hidden) return;
    try { if (sessionStorage.getItem(KEY) === "1") return; } catch {}
    const t = setTimeout(() => setMounted(true), SHOW_DELAY);
    return () => clearTimeout(t);
  }, [hidden]);

  useEffect(() => {
    if (!mounted) return;
    const auto = setTimeout(close, VISIBLE_MS);
    const onKey = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(auto);
      window.removeEventListener("keydown", onKey);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [mounted, close]);

  if (!mounted) return null;

  return (
    <div
      className={"diwali-overlay" + (leaving ? " hide" : "")}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Happy Govardhan Puja greeting"
    >
      <div className="diwali-card" onClick={(e) => e.stopPropagation()}>
        <button className="diwali-close" onClick={close} aria-label="Close greeting">×</button>
        <span className="diwali-spark s1" />
        <span className="diwali-spark s2" />
        <span className="diwali-spark s3" />

        <div className="diwali-diya" aria-hidden="true">🐄</div>
        <h2>Happy Govardhan Puja</h2>
        <div className="hi">गोवर्धन पूजा की हार्दिक शुभकामनाएं</div>
        <p>
          May Govardhan Puja bring prosperity, protection and happiness to you and your
          family. 🪔
        </p>
        <div className="from">— Team HoshiyarTech</div>
      </div>
    </div>
  );
}
