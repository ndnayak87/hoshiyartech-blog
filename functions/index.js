"use strict";

/**
 * HoshiyarTech Store — automatic digital delivery
 * -------------------------------------------------
 * 1. Razorpay payment hota hai  -> webhook is file me aata hai
 * 2. Order Firestore me save hota hai (secret token ke saath)
 * 3. Resend se buyer ko email jaata hai (download link)
 * 4. Buyer /store/download?o=...&t=... kholta hai -> links milte hain
 *
 * Secrets (firebase functions:secrets:set ...):
 *   RESEND_API_KEY
 *   RAZORPAY_WEBHOOK_SECRET
 *
 * Baaki config functions/.env se aata hai.
 */

const crypto = require("crypto");
const admin = require("firebase-admin");
const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const { logger } = require("firebase-functions");

admin.initializeApp();
const db = admin.firestore();
db.settings({ ignoreUndefinedProperties: true });
const FieldValue = admin.firestore.FieldValue;

const REGION = process.env.FUNCTIONS_REGION || "asia-south1";
const resendKey = defineSecret("RESEND_API_KEY");
const razorpayWebhookSecret = defineSecret("RAZORPAY_WEBHOOK_SECRET");

const SITE_URL = (process.env.SITE_URL || "https://www.hoshiyartech.in").replace(/\/+$/, "");
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || "info@hoshiyartech.in";
const EMAIL_FROM = process.env.EMAIL_FROM || "HoshiyarTech <orders@hoshiyartech.in>";
const PRODUCT_ID = process.env.PRODUCT_ID || "canva-template-bundle";
const PRODUCT_NAME = process.env.PRODUCT_NAME || "Canva Template Bundle";
const CANVA_URL = process.env.PRODUCT_CANVA_URL || "";
const GUIDE_URL = process.env.PRODUCT_GUIDE_URL || "";
const PDF_PATH = process.env.PRODUCT_PDF_STORAGE_PATH || "";
const PDF_BUCKET =
  process.env.PDF_BUCKET ||
  (process.env.GCLOUD_PROJECT
    ? `${process.env.GCLOUD_PROJECT}.firebasestorage.app`
    : undefined);
const TOKEN_DAYS = Number(process.env.DOWNLOAD_TOKEN_DAYS || 30);
const DOWNLOAD_LIMIT = Number(process.env.DOWNLOAD_LIMIT || 10);
const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS || `${SITE_URL},${SITE_URL.replace("://www.", "://")}`
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

// ---------------------------------------------------------------- helpers

function applyCors(req, res) {
  const origin = req.headers.origin;
  const localhost = /^http:\/\/localhost:\d+$/.test(origin || "");
  if (origin && (ALLOWED_ORIGINS.includes(origin) || localhost)) {
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Vary", "Origin");
  }
  res.set("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  res.set("Access-Control-Max-Age", "3600");
}

function corsBlocked(req, res) {
  const origin = req.headers.origin;
  if (!origin) return false;
  const localhost = /^http:\/\/localhost:\d+$/.test(origin);
  if (ALLOWED_ORIGINS.includes(origin) || localhost) return false;
  res.status(403).json({ ok: false, error: "Origin not allowed." });
  return true;
}

function safeEqual(a = "", b = "") {
  const ba = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function maskEmail(email = "") {
  const [name, domain] = String(email).split("@");
  if (!domain) return "***";
  const head = name.slice(0, 2);
  return `${head}${"*".repeat(Math.max(1, name.length - 2))}@${domain}`;
}

function money(amount, currency = "INR") {
  const value = Number(amount || 0) / 100;
  try {
    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

function readBody(req) {
  if (Buffer.isBuffer(req.rawBody)) return req.rawBody;
  if (typeof req.rawBody === "string") return Buffer.from(req.rawBody, "utf8");
  return null;
}

// ---------------------------------------------------------------- email

function emailHtml({ productName, orderId, amountLabel, downloadUrl }) {
  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#0b1020;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b1020;padding:28px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#151e3d;border:1px solid #26325e;border-radius:18px;overflow:hidden;">
  <tr><td style="padding:26px 28px 8px;">
    <div style="font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#38bdf8;font-weight:800;">HoshiyarTech</div>
    <h1 style="margin:10px 0 6px;font-size:24px;line-height:1.25;color:#eef2ff;">Payment received. Aapka product ready hai.</h1>
    <p style="margin:0;color:#9aa6c7;font-size:14px;line-height:1.6;">Thanks for buying the <b style="color:#eef2ff;">${productName}</b>. Neeche ke button se apne templates aur PDF guide khol lein.</p>
  </td></tr>
  <tr><td style="padding:18px 28px 6px;">
    <a href="${downloadUrl}" style="display:block;text-align:center;background:linear-gradient(135deg,#0ea5e9,#8b5cf6);color:#ffffff;text-decoration:none;font-weight:800;font-size:15px;padding:14px 18px;border-radius:999px;">Open my download page</a>
  </td></tr>
  <tr><td style="padding:18px 28px 4px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0e1530;border:1px solid #26325e;border-radius:12px;">
      <tr><td style="padding:14px 16px;font-size:13px;line-height:1.9;color:#9aa6c7;">
        <div><b style="color:#eef2ff;">Order ID:</b> ${orderId}</div>
        <div><b style="color:#eef2ff;">Amount:</b> ${amountLabel}</div>
        <div><b style="color:#eef2ff;">Delivery:</b> Instant digital access</div>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:16px 28px 8px;color:#9aa6c7;font-size:13px;line-height:1.6;">
    <b style="color:#eef2ff;">Kaise use karein:</b><br>
    1. "Open my download page" par click karein.<br>
    2. Canva template link kholkar "Use template" dabayein.<br>
    3. PDF guide me editing tips aur license details hain.
  </td></tr>
  <tr><td style="padding:8px 28px 24px;color:#9aa6c7;font-size:12px;line-height:1.7;">
    Link ${TOKEN_DAYS} din tak valid hai, ${DOWNLOAD_LIMIT} downloads tak. Link kaam na kare to isi email ka
    reply karein ya <a href="mailto:${SUPPORT_EMAIL}" style="color:#38bdf8;">${SUPPORT_EMAIL}</a> par likhein.
    <br><br>
    <span style="color:#6b7aa1;">HoshiyarTech · Tilda, Raipur, Chhattisgarh · hoshiyartech.in</span>
  </td></tr>
</table>
</td></tr>
</table>
</body></html>`;
}

function emailText({ productName, orderId, amountLabel, downloadUrl }) {
  return [
    `HoshiyarTech — ${productName}`,
    "",
    "Payment received. Aapka product ready hai.",
    "",
    `Download page: ${downloadUrl}`,
    `Order ID: ${orderId}`,
    `Amount: ${amountLabel}`,
    "",
    `Link ${TOKEN_DAYS} din tak valid hai, ${DOWNLOAD_LIMIT} downloads tak.`,
    `Help: ${SUPPORT_EMAIL}`,
  ].join("\n");
}

async function sendMail({ to, subject, html, text }) {
  const key = resendKey.value();
  if (!key) return { ok: false, error: "RESEND_API_KEY missing" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [to],
        subject,
        html,
        text,
        reply_to: SUPPORT_EMAIL,
      }),
    });
    if (!res.ok) {
      const body = await res.text();
      return { ok: false, error: `resend ${res.status}: ${body.slice(0, 300)}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err).slice(0, 300) };
  }
}

async function deliverEmail(order) {
  const downloadUrl = `${SITE_URL}/store/download?o=${encodeURIComponent(
    order.orderId
  )}&t=${encodeURIComponent(order.token)}`;
  const amountLabel = money(order.amount, order.currency);
  return sendMail({
    to: order.email,
    subject: `Your ${order.productName} — download link (${order.orderId})`,
    html: emailHtml({
      productName: order.productName,
      orderId: order.orderId,
      amountLabel,
      downloadUrl,
    }),
    text: emailText({
      productName: order.productName,
      orderId: order.orderId,
      amountLabel,
      downloadUrl,
    }),
  });
}

// ---------------------------------------------------------------- links

async function buildDownloadLinks() {
  const links = {};
  if (CANVA_URL) links.canvaUrl = CANVA_URL;
  if (GUIDE_URL) links.guideUrl = GUIDE_URL;

  if (PDF_PATH) {
    try {
      const bucket = admin.storage().bucket(PDF_BUCKET);
      const [url] = await bucket.file(PDF_PATH).getSignedUrl({
        action: "read",
        expires: Date.now() + 15 * 60 * 1000,
      });
      links.pdfUrl = url;
    } catch (err) {
      logger.warn("Signed PDF URL failed:", err.message);
      if (GUIDE_URL) links.pdfUrl = GUIDE_URL;
    }
  }
  return links;
}

// ---------------------------------------------------------------- webhook

exports.razorpayWebhook = onRequest(
  { region: REGION, secrets: [resendKey, razorpayWebhookSecret], timeoutSeconds: 60 },
  async (req, res) => {
    if (req.method !== "POST") {
      return res.status(405).json({ ok: false, error: "method-not-allowed" });
    }

    const signature = req.get("x-razorpay-signature") || "";
    const raw = readBody(req);
    if (!raw || !signature) {
      return res.status(400).json({ ok: false, error: "signature-missing" });
    }

    const expected = crypto
      .createHmac("sha256", razorpayWebhookSecret.value())
      .update(raw)
      .digest("hex");

    if (!safeEqual(expected, signature)) {
      logger.warn("Webhook signature mismatch");
      return res.status(400).json({ ok: false, error: "invalid-signature" });
    }

    let event;
    try {
      event = JSON.parse(raw.toString("utf8"));
    } catch {
      return res.status(400).json({ ok: false, error: "invalid-json" });
    }

    const type = event.event || "";
    const handled = ["payment_link.paid", "payment.captured", "order.paid"];
    if (!handled.includes(type)) {
      return res.json({ ok: true, ignored: type });
    }

    const payment = event?.payload?.payment?.entity || {};
    const link = event?.payload?.payment_link?.entity || {};
    const orderEntity = event?.payload?.order?.entity || {};

    const linkPayments = Array.isArray(link.payments) ? link.payments : [];
    const latestLinkPayment = linkPayments.length
      ? linkPayments[linkPayments.length - 1]
      : {};

    const orderId =
      payment.id ||
      latestLinkPayment.payment_id ||
      link.payment_id ||
      orderEntity.id ||
      "";
    if (!orderId) {
      logger.error("Webhook without a unique payment/order id", type);
      return res.json({ ok: true, warning: "no-order-id" });
    }

    const email = String(
      payment.email ||
        latestLinkPayment.email ||
        link.customer?.email ||
        orderEntity.email ||
        ""
    )
      .trim()
      .toLowerCase();
    const phone = String(
      payment.contact ||
        latestLinkPayment.contact ||
        link.customer?.contact ||
        orderEntity.contact ||
        ""
    ).trim();
    const amount = payment.amount ?? link.amount ?? orderEntity.amount_paid ?? 0;
    const currency = payment.currency || link.currency || "INR";
    const notes = link.notes || orderEntity.notes || payment.notes || {};
    const productId = notes.productId || link.reference_id || PRODUCT_ID;
    const productName = notes.productName || PRODUCT_NAME;

    const ref = db.collection("orders").doc(orderId);

    // Razorpay ek payment ke liye kai events bhej sakta hai
    // (payment.captured + payment_link.paid). Transaction se sirf ek
    // request email bhejti hai — double delivery nahi hoti.
    const claim = await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const existing = snap.exists ? snap.data() : null;

      const claimedAt = existing?.emailClaimedAt?.toDate?.()?.getTime() || 0;
      const inFlight = Date.now() - claimedAt < 2 * 60 * 1000;

      if (existing?.emailStatus === "sent") {
        return { skip: true, reason: "sent" };
      }
      if (existing?.emailStatus === "sending" && inFlight) {
        return { skip: true, reason: "sending" };
      }

      const token = existing?.token || crypto.randomBytes(24).toString("hex");

      tx.set(
        ref,
        {
          orderId,
          paymentId: payment.id || latestLinkPayment.payment_id || null,
          email,
          phone,
          amount,
          currency,
          productId,
          productName,
          token,
          status: "paid",
          gateway: "razorpay",
          eventType: type,
          createdAt: existing?.createdAt || FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
          downloadCount: existing?.downloadCount || 0,
          emailStatus: email ? "sending" : "no-email",
          emailClaimedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

      return { skip: false, token };
    });

    if (claim.skip) {
      logger.info("Duplicate webhook skipped", orderId, claim.reason);
      return res.json({ ok: true, duplicate: true });
    }

    const token = claim.token;

    if (!email) {
      logger.error("Payment without email — cannot deliver", orderId);
      await ref.set(
        { emailStatus: "no-email", emailError: "Buyer email missing in webhook" },
        { merge: true }
      );
      return res.json({ ok: true, warning: "no-email" });
    }

    const result = await deliverEmail({
      orderId,
      token,
      email,
      amount,
      currency,
      productName,
    });

    await ref.set(
      {
        emailStatus: result.ok ? "sent" : "failed",
        emailError: result.ok ? null : result.error,
        emailSentAt: result.ok ? FieldValue.serverTimestamp() : null,
      },
      { merge: true }
    );

    if (!result.ok) logger.error("Email failed", orderId, result.error);

    // Razorpay ko hamesha 200 — warna wo retry karta rehta hai.
    return res.json({ ok: true, email: result.ok });
  }
);

// ---------------------------------------------------------------- download

exports.orderDownload = onRequest(
  { region: REGION, timeoutSeconds: 30 },
  async (req, res) => {
    applyCors(req, res);
    if (req.method === "OPTIONS") return res.status(204).send("");
    if (corsBlocked(req, res)) return;
    if (req.method !== "GET") {
      return res.status(405).json({ ok: false, error: "method-not-allowed" });
    }

    const orderId = String(req.query.o || "").trim();
    const token = String(req.query.t || "").trim();
    if (!orderId || !token) {
      return res.status(400).json({ ok: false, error: "Link adhura hai." });
    }

    const ref = db.collection("orders").doc(orderId);
    const snap = await ref.get();
    if (!snap.exists) {
      return res.status(404).json({ ok: false, error: "Order nahi mila." });
    }

    const order = snap.data();
    if (!safeEqual(order.token, token)) {
      return res.status(403).json({ ok: false, error: "Link galat hai." });
    }

    const created = order.createdAt?.toDate?.() || new Date();
    const ageDays = (Date.now() - created.getTime()) / 86400000;
    if (ageDays > TOKEN_DAYS) {
      return res.status(410).json({
        ok: false,
        error: `Ye link ${TOKEN_DAYS} din baad expire ho gaya. Support se naya link maangein.`,
      });
    }

    const used = Number(order.downloadCount || 0);
    if (used >= DOWNLOAD_LIMIT) {
      return res.status(410).json({
        ok: false,
        error: `Download limit (${DOWNLOAD_LIMIT}) poori ho gayi. Support se naya link maangein.`,
      });
    }

    const links = await buildDownloadLinks();
    if (!Object.keys(links).length) {
      logger.error("Download links not configured (PRODUCT_CANVA_URL / PDF)");
      return res.status(503).json({
        ok: false,
        error: "Delivery is not configured yet. Please contact support.",
      });
    }

    await ref.update({
      downloadCount: FieldValue.increment(1),
      lastDownloadAt: FieldValue.serverTimestamp(),
    });

    return res.json({
      ok: true,
      orderId,
      product: order.productName || PRODUCT_NAME,
      email: maskEmail(order.email || ""),
      downloadsLeft: Math.max(0, DOWNLOAD_LIMIT - used - 1),
      ...links,
    });
  }
);

// ---------------------------------------------------------------- resend

exports.resendDownloadLink = onRequest(
  { region: REGION, secrets: [resendKey], timeoutSeconds: 60 },
  async (req, res) => {
    applyCors(req, res);
    if (req.method === "OPTIONS") return res.status(204).send("");
    if (corsBlocked(req, res)) return;
    if (req.method !== "POST") {
      return res.status(405).json({ ok: false, error: "method-not-allowed" });
    }

    const body = parseBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return res.status(400).json({ ok: false, error: "Email sahi nahi hai." });
    }

    const found = await db
      .collection("orders")
      .where("email", "==", email)
      .limit(20)
      .get();

    const orders = found.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((o) => o.token)
      .sort((a, b) => {
        const at = a.createdAt?.toDate?.()?.getTime() || 0;
        const bt = b.createdAt?.toDate?.()?.getTime() || 0;
        return bt - at;
      });

    if (!orders.length) {
      return res.status(404).json({
        ok: false,
        error: "Is email se koi order nahi mila. Checkout wala email try karein.",
      });
    }

    const order = orders[0];
    const last = order.lastResendAt?.toDate?.()?.getTime() || 0;
    if (Date.now() - last < 2 * 60 * 1000) {
      return res.json({
        ok: true,
        throttled: true,
        message: "Link abhi bheja gaya hai. 2 minute baad try karein.",
      });
    }

    const result = await deliverEmail({
      ...order,
      orderId: order.orderId || order.id,
      token: order.token,
      productName: order.productName || PRODUCT_NAME,
      amount: order.amount || 0,
      currency: order.currency || "INR",
    });
    await db.collection("orders").doc(order.id).set(
      {
        lastResendAt: FieldValue.serverTimestamp(),
        emailStatus: result.ok ? "sent" : "failed",
        emailError: result.ok ? null : result.error,
      },
      { merge: true }
    );

    if (!result.ok) {
      logger.error("Resend failed", order.id, result.error);
      return res.status(502).json({
        ok: false,
        error: "Email bhejne me problem aayi. Thodi der baad try karein.",
      });
    }

    return res.json({ ok: true, sent: true, orderId: order.id });
  }
);

// ---------------------------------------------------------------- health

exports.health = onRequest({ region: REGION }, async (req, res) => {
  res.json({
    ok: true,
    product: PRODUCT_NAME,
    siteUrl: SITE_URL,
    canvaConfigured: Boolean(CANVA_URL),
    guideConfigured: Boolean(GUIDE_URL),
    pdfConfigured: Boolean(PDF_PATH),
    tokenDays: TOKEN_DAYS,
    downloadLimit: DOWNLOAD_LIMIT,
  });
});
