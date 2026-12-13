import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { addNoIndexMeta, callApi, FUNCTIONS_BASE } from "../lib/commerce";
import { PRODUCT } from "../lib/storePage";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function StoreThankYou() {
  const [params] = useSearchParams();
  const paymentId =
    params.get("razorpay_payment_id") ||
    params.get("payment_id") ||
    params.get("paymentId") ||
    "";
  const linkStatus = params.get("razorpay_payment_link_status") || "";

  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | sent | throttled | error
  const [msg, setMsg] = useState("");

  useEffect(() => {
    document.title = `Order confirmed — ${PRODUCT.name} | HoshiyarTech`;
    return addNoIndexMeta();
  }, []);

  const failed = linkStatus && linkStatus !== "paid";

  async function resend(e) {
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
      const data = await callApi("resendDownloadLink", {
        method: "POST",
        body: { email: value },
      });
      if (data.throttled) {
        setState("throttled");
        setMsg(data.message || "Link was just sent. Try again in 2 minutes.");
      } else {
        setState("sent");
      }
    } catch (err) {
      setState("error");
      setMsg(err.message || "Could not resend the link. Please email us.");
    }
  }

  return (
    <div className="store-page">
      <div className="container">
        <div className="checkout-wrap">
          <div className="checkout-card">
            {failed ? (
              <>
                <div className="checkout-icon">⚠️</div>
                <h1>Payment not completed</h1>
                <p className="checkout-lead">
                  The payment did not go through, so no order was created. You can
                  try again from the store.
                </p>
              </>
            ) : (
              <>
                <div className="checkout-icon">✅</div>
                <h1>Payment received</h1>
                <p className="checkout-lead">
                  Thank you! Your download link is on its way to the email you used
                  at checkout. It usually arrives within a minute.
                </p>
              </>
            )}

            {paymentId && (
              <div className="checkout-meta">
                <div className="checkout-row">
                  <span>Order ID</span>
                  <b>{paymentId}</b>
                </div>
                <div className="checkout-row">
                  <span>Product</span>
                  <b>{PRODUCT.name}</b>
                </div>
                <div className="checkout-row">
                  <span>Delivery</span>
                  <b>Instant · email</b>
                </div>
              </div>
            )}

            <ol className="checkout-steps">
              <li>Check your inbox (and spam) for the download link.</li>
              <li>Open the link, then open the Canva template.</li>
              <li>Click <b>Use template</b> to make your own copy.</li>
            </ol>

            {!failed && (
              <div className="checkout-resend">
                <b>Didn&apos;t get the email?</b>
                <form onSubmit={resend} noValidate>
                  <input
                    type="email"
                    inputMode="email"
                    placeholder="Email used at checkout"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state !== "idle") setState("idle");
                    }}
                    disabled={state === "sending"}
                    aria-label="Email used at checkout"
                  />
                  <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={state === "sending" || !FUNCTIONS_BASE}
                  >
                    {state === "sending" ? "Sending…" : "Resend link"}
                  </button>
                </form>

                {state === "sent" && (
                  <p className="store-msg">
                    ✅ If an order exists for this email, the link has been sent.
                  </p>
                )}
                {state === "throttled" && <p className="store-msg">{msg}</p>}
                {state === "error" && <p className="store-msg err">{msg}</p>}
                {!FUNCTIONS_BASE && (
                  <p className="store-msg err">
                    Resend is not configured. Email{" "}
                    <a href="mailto:info@hoshiyartech.in">info@hoshiyartech.in</a>{" "}
                    with your order ID.
                  </p>
                )}
              </div>
            )}

            <p className="checkout-help">
              Need help? Email{" "}
              <a href="mailto:info@hoshiyartech.in?subject=Order%20help">
                info@hoshiyartech.in
              </a>{" "}
              with your order ID.
            </p>

            <div className="checkout-actions">
              <Link className="btn btn-ghost" to="/store">
                Back to store
              </Link>
              {failed && (
                <Link className="btn btn-primary" to="/store">
                  Try again
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
