// Hält die App für die Nutzung ohne Empfang bereit.
// VERSION bei jeder Änderung an einer Datei erhöhen, sonst sehen Handys weiter den alten Stand.
const VERSION = 11;
const CACHE = "pilz-app-" + VERSION;
const DATEIEN = ["./", "index.html", "pilze.js", "leaflet/leaflet.js", "leaflet/leaflet.css", "manifest.webmanifest", "fonts/figtree.woff2", "fonts/young-serif.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("pilz-app-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
