// Store checkout + delivery helpers.
// Sab kuch env se control hota hai — code badalne ki zaroorat nahi.

import { PRODUCT } from "./storePage";

const env = import.meta.env || {};

export const FUNCTIONS_BASE = String(env.VITE_FUNCTIONS_BASE || "")
  .trim()
  .replace(/\/+$/, "");

const ENV_CHECKOUT_URL = String(env.VITE_CHECKOUT_URL || "").trim();

// Featured product (pehla product) ka checkout URL.
export const CHECKOUT_URL = String(
  ENV_CHECKOUT_URL || PRODUCT.checkoutUrl || ""
).trim();

export const isCheckoutReady = /^https?:\/\//i.test(CHECKOUT_URL);

// Har product ka apna checkout URL. Env override sirf featured product par lagta hai.
export function checkoutUrlFor(product = PRODUCT) {
  if (!product) return "";
  if (product.id === PRODUCT.id && ENV_CHECKOUT_URL) return ENV_CHECKOUT_URL;
  return String(product.checkoutUrl || "").trim();
}

export function isCheckoutReadyFor(product = PRODUCT) {
  return /^https?:\/\//i.test(checkoutUrlFor(product));
}

export function formatPrice(amount = PRODUCT.price, currency = PRODUCT.currency || "INR") {
  if (amount === null || amount === undefined || amount === "") return "";
  try {
    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export async function callApi(path, { method = "GET", query, body } = {}) {
  if (!FUNCTIONS_BASE) {
    throw new Error("Delivery service abhi configure nahi hua hai.");
  }

  let url = `${FUNCTIONS_BASE}/${path}`;
  if (query) {
    const qs = new URLSearchParams(query).toString();
    if (qs) url += `?${qs}`;
  }

  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // ignore non-JSON responses
  }

  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export function addNoIndexMeta() {
  // Private pages (thank-you, download) search me na aayein.
  const meta = document.createElement("meta");
  meta.name = "robots";
  meta.content = "noindex";
  document.head.appendChild(meta);
  return () => meta.remove();
}
