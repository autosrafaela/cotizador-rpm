// Red primero: con señal trae siempre la última versión (tasas nuevas); sin señal usa la guardada.
const CACHE = "cotizador";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => {
    const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)).catch(()=>{});
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match("./"))));
});
