// 一度開けば、以後は通信なしで起動する。ゲーム本体は index.html の1ファイルに入っている。
// __VERSION__ はビルド時に中身のハッシュへ置き換わる。新しい版は、全ファイルを保存し終えてから切り替わる。
const PREFIX = 'super-racing-world-', NAME = PREFIX + 'b2431c3fd20a';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== NAME).map((k) => caches.delete(k))).then((gone) => self.clients.claim().then(() => { if (gone.length) return refresh(); })))));
// 同じ場所の下のフォルダには別のゲームも置かれる。自分のファイル以外には手を出さない
const own = (u) => { const s = self.registration.scope; if (!u.startsWith(s)) return false; const p = u.slice(s.length).split(/[?#]/)[0]; return p === '' || p === 'index.html' || FILES.includes(p); };
// 古い版を開いたままの画面を新しい版にする。返事をした画面は、レースの邪魔にならない所で自分で開き直す。返事のない古い画面は、ここから開き直す
const refresh = () => self.clients.matchAll({ type: 'window' }).then((cs) => Promise.all(cs.filter((c) => own(c.url)).map((c) => new Promise((done) => { const ch = new MessageChannel(), t = setTimeout(() => { c.navigate(c.url).catch(() => {}); done(); }, 1500); ch.port1.onmessage = () => { clearTimeout(t); done(); }; c.postMessage('updated', [ch.port2]); }))));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || !own(e.request.url)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then((c) => c.match(key, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
