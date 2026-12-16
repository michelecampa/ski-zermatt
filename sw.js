// Offline copy of the app. Change VERSION whenever you upload new files, so phones fetch the update.
const VERSION = 'ski-zermatt-v1';
const FILES = ['./', "data/net.json", "data/terrain.json", "data/texture.jpg", "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-500-normal.woff2", "fonts/barlow-latin-600-normal.woff2", "fonts/barlow-semi-condensed-latin-500-normal.woff2", "fonts/barlow-semi-condensed-latin-600-normal.woff2", "fonts/barlow-semi-condensed-latin-700-normal.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "lib/OrbitControls.js", "lib/lines/Line2.js", "lib/lines/LineGeometry.js", "lib/lines/LineMaterial.js", "lib/lines/LineSegments2.js", "lib/lines/LineSegmentsGeometry.js", "lib/three.min.js", "manifest.webmanifest"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// saved copy first (works offline), network only for anything not saved yet
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).catch(() => caches.match('./'))));
});
