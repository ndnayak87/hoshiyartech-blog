import { useEffect, useRef, useState } from "react";

const DISMISS_KEY = "ht_install_dismissed";

function isStandalone() {
  try {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  } catch {
    return false;
  }
}

function isIOS() {
  const ua = navigator.userAgent || "";
  return /iphone|ipad|ipod/i.test(ua);
}

// PWA install banner — Android/Desktop par asli install prompt,
// iPhone par "Add to Home Screen" ka hint.
export default function InstallApp() {
  const [deferred, setDeferred] = useState(null);
  const [show, setShow] = useState(false);
  const [ios, setIos] = useState(false);
  const deferredRef = useRef(null);

  useEffect(() => {
    if (isStandalone()) return;

    const iosDevice = isIOS();
    setIos(iosDevice);

    let dismissed = false;
    try { dismissed = localStorage.getItem(DISMISS_KEY) === "1"; } catch {}

    function reveal() {
      if (!isStandalone()) setShow(true);
    }

    function onPrompt(e) {
      e.preventDefault();
      deferredRef.current = e;
      setDeferred(e);
      if (!dismissed) setTimeout(reveal, 3000);
    }

    function onInstalled() {
      setShow(false);
      setDeferred(null);
      deferredRef.current = null;
    }

    function onRequest() {
      dismissed = false;
      try { localStorage.removeItem(DISMISS_KEY); } catch {}
      reveal();
    }

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener("ht-install-request", onRequest);

    let t;
    if (iosDevice && !dismissed) t = setTimeout(reveal, 7000);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener("ht-install-request", onRequest);
      if (t) clearTimeout(t);
    };
  }, []);

  function close() {
    try { localStorage.setItem(DISMISS_KEY, "1"); } catch {}
    setShow(false);
  }

  async function install() {
    const ev = deferredRef.current;
    if (!ev) return;
    try {
      ev.prompt();
      const choice = await ev.userChoice;
      if (choice && choice.outcome === "accepted") setShow(false);
    } catch {}
    deferredRef.current = null;
    setDeferred(null);
  }

  if (!show) return null;

  return (
    <div className="install-bar" role="dialog" aria-label="HoshiyarTech app install karo">
      <div className="install-icon">📲</div>
      <div className="install-text">
        <b>HoshiyarTech App install karo</b>
        <span>
          {ios
            ? "Safari me Share → Add to Home Screen dabao"
            : "Home screen par icon — offline bhi padho!"}
        </span>
      </div>
      {!ios && deferred ? (
        <button className="btn btn-primary btn-small" onClick={install}>Install</button>
      ) : null}
      <button className="install-x" onClick={close} aria-label="Band karo">✕</button>
    </div>
  );
}
