// 一度開けば、以後は通信なしで起動する。ゲーム本体は index.html の1ファイルに入っている。
// __VERSION__ はビルド時に中身のハッシュへ置き換わる。新しい版は、全ファイルを保存し終えてから切り替わる。
const PREFIX = 'super-racing-world-', NAME = PREFIX + '1cbb9d97ff74';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then((c) => c.match(key, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
