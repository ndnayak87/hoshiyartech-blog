import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { addNoIndexMeta, callApi, FUNCTIONS_BASE } from "../lib/commerce";
import { PRODUCT } from "../lib/storePage";

export default function StoreDownload() {
  const [params] = useSearchParams();
  const orderId = params.get("o") || params.get("order") || "";
  const token = params.get("t") || params.get("token") || "";

  const [state, setState] = useState("loading"); // loading | ok | error
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    document.title = `Your download — ${PRODUCT.name} | HoshiyarTech`;
    return addNoIndexMeta();
  }, []);

  useEffect(() => {
    let alive = true;

    async function load() {
      if (!FUNCTIONS_BASE) {
        if (alive) {
          setState("error");
          setMsg(
            "Download service is not configured yet. Please email info@hoshiyartech.in with your order ID."
          );
        }
        return;
      }
      if (!orderId || !token) {
        setState("error");
        setMsg(
          "This link is incomplete. Open the link from your order email, or request a new one."
        );
        return;
      }
      try {
        const result = await callApi("orderDownload", {
          query: { o: orderId, t: token },
        });
        if (!alive) return;
        setData(result);
        setState("ok");
      } catch (err) {
        if (!alive) return;
        setState("error");
        if (err.status === 403 || err.status === 404) {
          setMsg("This link is not valid. Please use the link from your order email.");
        } else if (err.status === 410) {
          setMsg(err.message || "This link has expired. Please request a new one.");
        } else {
          setMsg(err.message || "Something went wrong. Please try again.");
        }
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, [orderId, token]);

  return (
    <div className="store-page">
      <div className="container">
        <div className="checkout-wrap">
          <div className="checkout-card">
            {state === "loading" && (
              <>
                <div className="checkout-icon">⏳</div>
                <h1>Checking your order…</h1>
                <p className="checkout-lead">One moment, we are verifying the link.</p>
              </>
            )}

            {state === "error" && (
              <>
                <div className="checkout-icon">🔒</div>
                <h1>Link problem</h1>
                <p className="checkout-lead">{msg}</p>
                <div className="checkout-actions">
                  <Link className="btn btn-primary" to="/store/thank-you">
                    Request a new link
                  </Link>
                  <a className="btn btn-ghost" href="mailto:info@hoshiyartech.in">
                    Email support
                  </a>
                </div>
              </>
            )}

            {state === "ok" && data && (
              <>
                <div className="checkout-icon">🎉</div>
                <h1>Your files are ready</h1>
                <p className="checkout-lead">
                  {data.product || PRODUCT.name} — thank you for your purchase.
                </p>

                {data.email && (
                  <p className="checkout-small">
                    Order linked to <b>{data.email}</b>
                  </p>
                )}

                <div className="download-links">
                  {data.canvaUrl && (
                    <a
                      className="btn btn-primary"
                      href={data.canvaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Canva templates →
                    </a>
                  )}
                  {data.pdfUrl && (
                    <a
                      className="btn btn-ghost"
                      href={data.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Download PDF guide
                    </a>
                  )}
                  {!data.pdfUrl && data.guideUrl && (
                    <a
                      className="btn btn-ghost"
                      href={data.guideUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Download PDF guide
                    </a>
                  )}
                </div>

                <ul className="download-tips">
                  <li>
                    In Canva, click <b>Use template</b> to copy the designs into your
                    own account.
                  </li>
                  <li>Replace the text, colours and photos — everything is editable.</li>
                  <li>The licence covers personal and commercial use, not resale.</li>
                </ul>

                <p className="download-note">
                  {typeof data.downloadsLeft === "number" && (
                    <>
                      You can open this page <b>{data.downloadsLeft}</b> more time
                      {data.downloadsLeft === 1 ? "" : "s"} before the link expires.{" "}
                    </>
                  )}
                  Keep this link private — it is tied to your order.
                </p>

                <div className="checkout-actions">
                  <Link className="btn btn-ghost" to="/store">
                    Back to store
                  </Link>
                  <a
                    className="btn btn-ghost"
                    href="mailto:info@hoshiyartech.in?subject=Order%20help"
                  >
                    Need help?
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
