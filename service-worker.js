const CACHE = "bee-prototype-v6";
const CORE_ASSETS = [
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/demo-eagle.png",
  "./assets/splash-logo.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const request = event.request;
  const url = new URL(request.url);

  // For page navigations and same-origin app files, prefer the live network copy.
  if (request.mode === "navigate" || url.origin === self.location.origin) {
    event.respondWith(
      fetch(request, { cache: "no-store" })
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
          return response;
        })
        .catch(() =>
          caches.match(request).then(cached => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // For anything external, use cache as a simple fallback.
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request))
  );
});