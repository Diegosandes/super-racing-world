// 一度開けば、以後は通信なしで起動する。新しい版は全ファイルを保存し終えたら、すぐに切り替わる
const PREFIX = 'project-aether-', NAME = PREFIX + '75a70f55e1e4';
const FILES = ["./","assets/index-BTWgu00F.js","assets/index-DnOvn1tP.css","data/animals.bin","data/animals.json","data/biome.bin","data/ground_albedo.webp","data/ground_normal.webp","data/height.bin","data/hero.bin","data/hero.json","data/hide.webp","data/leaves.webp","data/masks.bin","data/monsters.bin","data/monsters.json","data/scan.bin","data/scan.json","data/scan.webp","data/trees.bin","data/trees.json","data/trees.webp","data/trees_n.webp","data/world.json","icons/180.png","icons/192.png","icons/512.png","licenses/assets.txt","manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== NAME).map((k) => caches.delete(k)))).then((gone) => self.clients.claim().then(() => { if (gone.length) return refresh(); }))));
// 古い版を開いたままの画面を新しくする。返事をした画面は遊びの邪魔にならない所で自分で開き直す。返事のない古い画面は、ここから開き直す
const refresh = () => self.clients.matchAll({ type: 'window' }).then((cs) => Promise.all(cs.filter((c) => c.url.startsWith(self.registration.scope)).map((c) => new Promise((done) => { const ch = new MessageChannel(), t = setTimeout(() => { c.navigate(c.url).catch(() => {}); done(); }, 1500); ch.port1.onmessage = () => { clearTimeout(t); done(); }; c.postMessage('updated', [ch.port2]); }))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then((c) => c.match(key, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
