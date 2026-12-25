// Keeps gyro_page.html in the phone after the first visit: later it opens without the network, and a newer copy is fetched behind the scenes.
// On the site it lies next to the page as sw.js.
const KEEP = "gyro-page", fresh = async () => { const r = await fetch("./", { cache: "no-cache" }); if (r.ok) await (await caches.open(KEEP)).put("./", r.clone()); return r; };
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(fresh()); });
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => { if (e.request.mode !== "navigate") return; const net = fresh(); e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.match("./", { cacheName: KEEP }).then((r) => r || net)); });
