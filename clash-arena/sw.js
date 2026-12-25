// 全ファイルを端末に保存して、通信なしで遊べるようにする係。FILES と VERSION はビルド時に入る（vite.config.ts）
// 同じ場所にある、ほかのゲームの保存には触れない
const FILES = ["./","assets/index-7eBolhuL.js","assets/index-PSt9XWG7.css","icons/180.png","icons/192.png","icons/512.png","icons/mask.png","manifest.webmanifest"], NAME = 'clash-arena-bbc954be4174';
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('message', e => { if (e.data === 'use') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('clash-arena-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = e.request.url.split(/[?#]/)[0], base = self.registration.scope; if (e.request.method !== 'GET' || !u.startsWith(base)) return;
  const f = u.slice(base.length); if (f && f !== 'index.html' && !FILES.includes(f)) return;
  e.respondWith(caches.open(NAME).then(c => c.match(base + (f === 'index.html' ? '' : f))).then(r => r || fetch(e.request)));
});
