const scope = new URL(self.registration.scope);
const prefix = 'gummy-hub:' + scope.pathname + ':';
const cacheName = prefix + 'arcade-0.5.44-parque';
const url = path => new URL(path, scope).href;
const home = url('./');
const html = url('./index.html');
const files = new Set([
  "install-hub.js",
  "jogos/predio23/assets/interface/cover.webp",
  "manifest.webmanifest",
  "arcade/app.js",
  "arcade/news.json",
  "arcade/duel.webp",
  "arcade/game-footer.js",
  "arcade/aranhas.webp",
  "arcade/avatar0.webp",
  "arcade/avatar1.webp",
  "arcade/avatar2.webp",
  "arcade/avatar3.webp",
  "arcade/bora.webp",
  "arcade/chopper.webp",
  "arcade/combat.webp",
  "arcade/dungeon.webp",
  "arcade/elemental.webp",
  "arcade/enduro.webp",
  "arcade/genesis.webp",
  "arcade/logo.webp",
  "arcade/mask.png",
  "arcade/meleka-180.png",
  "arcade/meleka-192.png",
  "arcade/meleka-512.png",
  "arcade/miner.webp",
  "arcade/mundo.webp",
  "arcade/nunito.woff",
  "arcade/parque.webp",
  "arcade/refugio.webp",
  "arcade/slime.webp",
  "arcade/spider.webp",
  "arcade/style.css",
  "arcade/tcg.webp",
  "arcade/teste.webp",
  "arcade/totem.webp"
].map(url));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll([home, ...files].map(href => new Request(href, {cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith(prefix) && name !== cacheName)
    .map(name => caches.delete(name)))));
});
// Only the Hub shell gets an offline fallback. Never intercept a game's files
// or cross-origin navigation. A new deployment does not reload running pages.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const target = new URL(request.url);
  target.search = '';
  target.hash = '';
  const navigation = request.mode === 'navigate' && (target.href === home || target.href === html);
  if (!navigation && !files.has(target.href)) return;
  const key = navigation ? home : target.href;
  event.respondWith((async () => {
    try {
      const response = await fetch(navigation ? new Request(request, {cache:'no-cache'}) : request);
      if (response.ok) await caches.open(cacheName).then(cache => cache.put(key, response.clone())).catch(() => {});
      if (response.status < 500) return response;
      return (await caches.open(cacheName).then(cache => cache.match(key))) || response;
    } catch {
      return (await caches.open(cacheName).then(cache => cache.match(key))) || Response.error();
    }
  })());
});


