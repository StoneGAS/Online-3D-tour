// The page is no longer kept in the phone: this wipes a copy saved on 25.12.2026 and switches itself off.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => { await caches.delete("gyro-page"); await self.registration.unregister(); })()));
