// Offline support: keeps the app, its fonts and the Firebase SDK on this
// computer so lessons, practice and the on-device helper work with no internet.
// Bump VERSION whenever you change any file listed in SHELL.

const VERSION = "lab-companion-v2";
const SHELL = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./js/lessons.js",
  "./js/lessons-office.js",
  "./js/lessons-cs.js",
  "./js/i18n.js",
  "./js/i18n-studio.js",
  "./js/studio.js",
  "./js/turtle.js",
  "./js/sheet-engine.js",
  "./js/odf.js",
  "./js/store.js",
  "./js/icons.js",
  "./js/practice.js",
  "./js/hybrid-ai.js",
  "./js/firebase-config.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];
// Versioned files that never change at the same URL: cache them on first use.
const CDN_HOSTS = ["www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (req.mode === "navigate") {
      // Fresh page when online, cached page when offline.
      event.respondWith(
        fetch(req)
          .then((res) => {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put("./index.html", copy));
            return res;
          })
          .catch(() => caches.match("./index.html")),
      );
      return;
    }
    // Serve from cache straight away, refresh in the background.
    event.respondWith(
      caches.open(VERSION).then(async (cache) => {
        const cached = await cache.match(req);
        const network = fetch(req)
          .then((res) => {
            if (res.ok) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || network;
      }),
    );
    return;
  }

  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.open(VERSION).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res.ok || res.type === "opaque") cache.put(req, res.clone());
        return res;
      }),
    );
  }
});
