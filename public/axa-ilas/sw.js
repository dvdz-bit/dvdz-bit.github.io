/* AXA HK ILAS Hub — Network-First Service Worker (auto-syncs latest data when online, offline-ready fallback) */
const CACHE_NAME = "axa-ilas-pwa-v21";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./logo-peak.png",
  "./wechat-qr.png",
  "./favicon-peak.png",
  "./apple-touch-icon-peak.png",
  "./icon-peak-192.png",
  "./icon-peak-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never cache local live API endpoints
  if (url.pathname.startsWith("/api/")) return;

  // Network-first so opening the phone App always syncs the latest deployed AXA & Yahoo data
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
