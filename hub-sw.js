const scope = new URL(self.registration.scope);
const prefix = 'gummy-hub:' + scope.pathname + ':';
const cacheName = prefix + 'v1';
const url = path => new URL(path, scope).href;
const home = url('./');
const html = url('./index.html');
const files = new Set([
  'install-hub.js', 'manifest.webmanifest', 'img/meleka-games.webp',
  'img/pwa/icon-192.png', 'img/pwa/icon-512.png', 'img/pwa/apple-touch-icon.png',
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
