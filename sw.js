// Uygulamayı telefonda saklar. Yeni sürüm, bir sonraki açılışta devreye girer.
const V = 'hayalbaz-50c9c2293b', L = ["./", "app.js", "figurler.js", "ikon/180.png", "ikon/192.png", "ikon/512.png", "ikon/maske.png", "masallar.js", "pwa.js", "site.webmanifest", "yazi.css", "yazi/alegreya-sans-latin-400-normal.woff2", "yazi/alegreya-sans-latin-500-normal.woff2", "yazi/alegreya-sans-latin-700-normal.woff2", "yazi/alegreya-sans-latin-800-normal.woff2", "yazi/alegreya-sans-latin-ext-400-normal.woff2", "yazi/alegreya-sans-latin-ext-500-normal.woff2", "yazi/alegreya-sans-latin-ext-700-normal.woff2", "yazi/alegreya-sans-latin-ext-800-normal.woff2", "yazi/rakkas-latin-400-normal.woff2", "yazi/rakkas-latin-ext-400-normal.woff2"];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(L.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('hayalbaz-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
