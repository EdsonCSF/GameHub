// Aplicativo instalado: a rede vem sempre primeiro, para a versão nova chegar na hora.
// O que já foi aberto fica guardado e só é usado quando não há internet.
const NOME = 'parque-esquecidos-1', CASA = new URL('index.html', self.registration.scope).href;
const chave = u => { const q = new URL(u); q.search = q.hash = ''; return q.href; };
const guarda = async (u, r) => { try { await (await caches.open(NOME)).put(chave(u), r); } catch {} };

self.addEventListener('install', e => e.waitUntil((async () => {
  const r = await fetch(CASA, { cache: 'no-cache' }); if (!r.ok) throw Error('index ' + r.status);
  const html = await r.clone().text(); await guarda(CASA, r);
  // scripts, estilos e imagens citados na página, sem lista para manter à mão
  const urls = new Set([...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m => new URL(m[1], CASA).href).filter(u => new URL(u).origin === location.origin && /\.(js|css|webp|png|webmanifest)$/.test(new URL(u).pathname)));
  await Promise.all([...urls].map(async u => { try { const q = await fetch(u); if (q.ok) await guarda(u, q); } catch {} }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('parque-esquecidos-') && n !== NOME) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(q); if (r.status === 200) { const c = r.clone(); e.waitUntil(guarda(q.url, c)); }
      return r;
    } catch (erro) {
      const c = await caches.open(NOME), r = await c.match(chave(q.url)) || (q.mode === 'navigate' ? await c.match(CASA) : null);
      if (r) return r; throw erro;
    }
  })());
});
