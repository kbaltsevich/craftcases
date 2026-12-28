/* Service worker для GitHub Pages / PWA: офлайн-оболочка + кэш CDN */
const CACHE = "craftcases-v2";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  if (sameOrigin) {
    // Навигация: сеть, при отсутствии — кэш index.html (работает на GitHub Pages с подпапкой)
    if (req.mode === "navigate") {
      event.respondWith(
        fetch(req).then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put("./index.html", copy)).catch(() => {});
          return res;
        }).catch(() => caches.match("./index.html").then(r => r || caches.match("./")))
      );
      return;
    }
    // Статика своего origin: кэш, затем сеть
    event.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }))
    );
    return;
  }

  // CDN (three.js, jsPDF, шрифты): cache-first с обновлением в фоне
  event.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(req).then(hit => {
        const net = fetch(req).then(res => {
          if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()).catch(() => {});
          return res;
        }).catch(() => null);
        if (hit) { net; return hit; }
        return net.then(res => res || new Response("", { status: 504, statusText: "offline" }));
      })
    )
  );
});
