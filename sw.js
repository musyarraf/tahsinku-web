// TahsinKu service worker — PWA installable, tetap bisa dibaca offline.
//
// Strategi (v6):
// - Navigasi (index.html): network-first. Pengguna online selalu mendapat
//   versi terbaru; salinan cache hanya dipakai saat offline. Ini mencegah
//   pengguna PWA terjebak versi lama seperti pada cache-first murni (v5).
// - Aset statis se-origin (manifest, ikon): stale-while-revalidate.
// - Font Google (CSS + berkas font): cache runtime, agar tampilan offline
//   tidak jatuh ke font sistem.
// - Audio murottal (cdn.equran.id) tidak di-cache: streaming langsung.
// Hanya SATU salinan index.html yang disimpan (kunci "index.html"), bukan
// "./" dan "index.html" sekaligus seperti v5.
const CACHE = "tahsinku-v6";
const FONT_CACHE = "tahsinku-fonts-v1";
const ASSETS = ["index.html", "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // cache:"reload" agar aset awal tidak diambil dari HTTP cache basi.
      cache.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" })))
        .catch(() => cache.addAll(ASSETS))
    )
    // Tidak skipWaiting otomatis: bila ini pembaruan, halaman menampilkan
    // banner "Versi baru tersedia" dan pengguna yang memutuskan memuat
    // ulang (pesan SKIP_WAITING di bawah). Instalasi pertama tetap
    // langsung aktif karena belum ada service worker pengendali.
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE && k !== FONT_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

function isFontRequest(url) {
  return url.hostname === "fonts.googleapis.com" ||
         url.hostname === "fonts.gstatic.com";
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Font Google: cache-first runtime (berkas font tidak berubah).
  if (isFontRequest(url)) {
    event.respondWith(
      caches.open(FONT_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && (res.ok || res.type === "opaque"))
              cache.put(req, res.clone());
            return res;
          });
        })
      )
    );
    return;
  }

  // Selain se-origin (mis. audio murottal): biarkan browser menangani.
  if (url.origin !== self.location.origin) return;

  // Navigasi halaman: network-first + fallback cache offline.
  // ignoreSearch membuat tautan berbagi berparameter tetap terbuka offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put("index.html", copy));
        }
        return res;
      }).catch(() =>
        caches.match("index.html", { ignoreSearch: true })
          .then((cached) => cached || caches.match(req, { ignoreSearch: true }))
      )
    );
    return;
  }

  // Aset statis se-origin: stale-while-revalidate.
  event.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((cached) => {
        const network = fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => cached);
        event.waitUntil(network.catch(() => {}));
        return cached || network;
      })
    )
  );
});
