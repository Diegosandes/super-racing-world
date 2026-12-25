// 一度開けば、以後は通信なしで起動する。新しい版は全ファイルを保存し終え、次に開き直したときに切り替わる
const PREFIX = 'project-aether-', NAME = PREFIX + '37a25ac695fd';
const FILES = ["./","assets/index-B3P-kaL-.css","assets/index-BkyNkW0H.js","data/ground_albedo.webp","data/ground_normal.webp","data/height.bin","data/hero.bin","data/hero.json","data/leaves.webp","data/masks.bin","data/world.json","icons/180.png","icons/192.png","icons/512.png","manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then((c) => c.match(key, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
