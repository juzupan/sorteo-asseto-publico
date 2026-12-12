// Service worker de la PWA. build.mjs pone el nombre de la caché y la lista de archivos.
const CACHE = "sorteo-1.7.0-f846bc6dd2";
const SHELL = ["./","manifest.webmanifest","vendor/supabase.js","icon-180.png","icon-192.png","icon-512.png","pk_c0.json","pk_c1.json","pk_c2.json","pk_c3.json","pk_t0.json","pk_t1.json","pk_t2.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))));
  // Primera instalación: se activa de una. Si ya había una versión, espera a que el usuario toque "Actualizar".
  if (!self.registration.active) self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("sorteo-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // Supabase y demás van directo a la red.
  if (r.mode === "navigate") {
    // La app abre al instante desde la caché; sin conexión también.
    e.respondWith(caches.match("./", { cacheName: CACHE }).then(m => m || fetch(r)));
    return;
  }
  e.respondWith(caches.match(r, { cacheName: CACHE, ignoreSearch: true }).then(m => m || fetch(r).then(res => {
    if (res.ok && u.pathname.startsWith(new URL("./", location).pathname)) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  })));
});
