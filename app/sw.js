// Service worker de la PWA. build.mjs pone los nombres de las cachés y las listas de archivos.
// La página (index.html) va primero a la red: si hay conexión siempre abre la versión publicada.
// Sin conexión abre la última que se guardó. Las fotos van en su propia caché y solo se bajan de nuevo si cambian.
const SHELL_CACHE = "sorteo-app-1.68.0-2fcb8050bcf8";
const IMG_CACHE = "sorteo-img-86d8411ab168";
const SHELL = ["./","manifest.webmanifest","vendor/supabase.js","icon-180.png","icon-192.png"];
const IMGS = [];
const KEEP = [SHELL_CACHE, IMG_CACHE];

self.addEventListener("install", e => {
  e.waitUntil(Promise.all([
    caches.open(SHELL_CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))),
    caches.open(IMG_CACHE).then(async c => { for (const u of IMGS) if (!(await c.match(u))) await c.add(new Request(u, { cache: "reload" })); })
  ]).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("sorteo-") && !KEEP.includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const home = new URL("./", self.location).href;

// La página abre al instante desde la caché y se actualiza por detrás. Si no hay copia guardada, o si la app pidió
// una versión nueva (?v=), va a la red primero.
async function fresh(req) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 8000);
  try {
    // "no-cache" pregunta siempre, pero si no cambió el servidor contesta "igual" y no se baja la app completa otra vez
    const res = await fetch(req.url, { cache: "no-cache", signal: ctl.signal });
    if (res.ok) { const c = await caches.open(SHELL_CACHE); await c.put(home, res.clone()); }
    return res;
  } finally { clearTimeout(t); }
}
async function page(e) {
  const req = e.request;
  const cached = await caches.match(home);
  if (cached && !new URL(req.url).searchParams.has("v")) {
    e.waitUntil(fresh(req).catch(() => {}));
    return cached;
  }
  try { return await fresh(req); } catch (err) { return cached || Response.error(); }
}

// Avisos (desde v1.46.0): los manda una app de Windows (alguien en línea, alguien entró a tu servidor, retos nuevos; k = cuál). El iPhone exige mostrar uno por cada mensaje que llega.
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data.json() || {}; } catch (err) {}
  const s = (v, f) => (typeof v === "string" && v ? v.slice(0, 180) : f), k = ["servidor", "retos"].includes(d.k) ? d.k : "enlinea";
  e.waitUntil(self.registration.showNotification(s(d.t, "Hay alguien en línea"), { body: s(d.b, "Abre RaceHub en tu PC y súmate a correr."), tag: k, data: { ir: k === "retos" ? "retos" : "" }, renotify: true, icon: "icon-192.png" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const ir = e.notification.data && e.notification.data.ir === "retos" ? "retos" : "";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(L => { const w = L.find(c => c.url.startsWith(home)); if (!w) return self.clients.openWindow(home + (ir && "#" + ir)); if (ir) w.postMessage({ ir }); return w.focus(); }));
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // Supabase y demás van directo a la red.
  if (u.pathname.endsWith("/version.json")) return; // siempre de la red
  if (r.mode === "navigate") { e.respondWith(page(e)); return; }
  // Fotos (img/<clave>.webp): de la caché si ya se bajaron; si no, de la red y se guardan para la próxima.
  if (u.pathname.includes("/img/")) {
    e.respondWith(caches.open(IMG_CACHE).then(async c => (await c.match(r)) || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; })));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r)));
});
