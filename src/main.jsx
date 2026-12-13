import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./webomedia.css";

// PWA: service worker har visit par register karo (install prompt + offline ke liye).
// Wahi file FCM push notification bhi handle karti hai.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/firebase-messaging-sw.js").catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
