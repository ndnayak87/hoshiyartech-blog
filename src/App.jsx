import { lazy, Suspense, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./lib/auth";
import { useBlogs } from "./lib/store";
import { analytics, logEvent } from "./lib/firebase";
import { listenForeground } from "./lib/notify";
import NotifyPrompt from "./components/NotifyPrompt";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { RequireAdmin } from "./components/RequireAdmin";
import Home from "./pages/Home";
import Post from "./pages/Post";
import Login from "./pages/Login";
import Company from "./pages/Company";
import Store from "./pages/Store";
import StoreThankYou from "./pages/StoreThankYou";
import StoreDownload from "./pages/StoreDownload";
import Contact from "./pages/Contact";
import Locator from "./pages/Locator";
import Legal from "./pages/Legal";

// Admin pages sirf admin ke liye — normal visitor ka bundle chhota rahe.
const Write = lazy(() => import("./pages/Write"));
const Admin = lazy(() => import("./pages/Admin"));

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// /#services, /#quote etc. par navigate karne par section tak scroll.
function HashScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}

function Shell() {
  const { blogs, create, update, remove, reset } = useBlogs();
  const { isAdmin } = useAuth();
  const [search, setSearch] = useState("");
  const loc = useLocation();

  // Push notification listener (site khuli ho tab)
  useEffect(() => { listenForeground(); }, []);

  // Har page-visit Analytics me (agar configured hai)
  useEffect(() => {
    if (analytics) {
      try { logEvent(analytics, "page_view", { page_path: loc.pathname }); } catch {}
    }
  }, [loc.pathname]);

  function handleReset() {
    if (confirm("Sample articles wapas laaye? Aapke naye articles hat jayenge.")) reset();
  }

  return (
    <>
      <ScrollTop />
      <HashScroll />
      <NotifyPrompt />
      <Header setSearch={setSearch} />
      <Suspense fallback={<div className="container narrow center-box"><p className="muted">Load ho raha hai…</p></div>}>
      <main>
      <Routes>
        <Route path="/" element={<Home blogs={blogs} search={search} setSearch={setSearch} onReset={handleReset} />} />
        <Route path="/post/:id" element={<Post blogs={blogs} onDelete={remove} />} />
        <Route path="/company" element={<Company />} />
        <Route path="/store" element={<Store />} />
        <Route path="/store/thank-you" element={<StoreThankYou />} />
        <Route path="/store/download" element={<StoreDownload />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/locator" element={<Locator />} />
        <Route path="/privacy" element={<Legal page="privacy" />} />
        <Route path="/terms" element={<Legal page="terms" />} />
        <Route path="/refund" element={<Legal page="refund" />} />
        <Route path="/license" element={<Legal page="license" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/write" element={<RequireAdmin isAdmin={isAdmin}><Write blogs={blogs} onCreate={create} onUpdate={update} /></RequireAdmin>} />
        <Route path="/edit/:id" element={<RequireAdmin isAdmin={isAdmin}><Write blogs={blogs} onCreate={create} onUpdate={update} /></RequireAdmin>} />
        <Route path="/admin" element={<RequireAdmin isAdmin={isAdmin}><Admin blogs={blogs} onDelete={remove} onReset={reset} /></RequireAdmin>} />
        <Route path="*" element={<div className="container narrow center-box"><h2>404 — Page nahi mila</h2></div>} />
      </Routes>
      </main>
      </Suspense>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Shell />
      </AuthProvider>
    </BrowserRouter>
  );
}
