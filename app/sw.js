// Service worker de la PWA. build.mjs pone los nombres de las cachés y las listas de archivos.
// La página (index.html) va primero a la red: si hay conexión siempre abre la versión publicada.
// Sin conexión abre la última que se guardó. Las fotos van en su propia caché y solo se bajan de nuevo si cambian.
const SHELL_CACHE = "sorteo-app-1.8.1-736411b4a1f8";
const IMG_CACHE = "sorteo-img-7cbad0941631";
const SHELL = ["./","manifest.webmanifest","vendor/supabase.js","fonts/archivo-expanded.woff2","icon-180.png","icon-192.png","icon-512.png"];
const IMGS = ["pk_c0.json","pk_c1.json","pk_c2.json","pk_c3.json","pk_t0.json","pk_t1.json","pk_t2.json"];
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

async function page(req) {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 6000);
    const res = await fetch(req.url, { cache: "no-store", signal: ctl.signal });
    clearTimeout(t);
    if (res.ok) { const c = await caches.open(SHELL_CACHE); await c.put(home, res.clone()); }
    return res;
  } catch (err) {
    return (await caches.match(home)) || Response.error();
  }
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // Supabase y demás van directo a la red.
  if (u.pathname.endsWith("/version.json")) return; // siempre de la red
  if (r.mode === "navigate") { e.respondWith(page(r)); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r)));
});
