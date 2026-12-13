// Service worker du guide Pokopia : permet d'utiliser le site sans internet.
// Change le numéro de version quand tu modifies tes fichiers pour forcer la mise à jour.
const CACHE = "pokopia-v1";
const CORE = ["./", "./index.html", "./style.css", "./script.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
const CACHE_HOSTS = ["raw.githubusercontent.com", "fonts.googleapis.com", "fonts.gstatic.com", "www.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.origin !== location.origin && !CACHE_HOSTS.includes(url.hostname)) return; // Firebase, PokéAPI… : toujours en ligne
  // On répond tout de suite avec la copie en cache, et on met à jour en arrière-plan
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(req, { ignoreSearch: url.origin === location.origin });
    const network = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }).catch(() => cached);
    return cached || network;
  }));
});