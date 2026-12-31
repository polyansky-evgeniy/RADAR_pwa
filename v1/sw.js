const CACHE_VERSION = 'radar-v1-shell-29';
const SHELL = ['./index.html', './manifest.json', './cards.js'];
const ICONS = ['./icon-192.png', './icon-512.png', './icon-dark-512.png', './icon-maskable-192.png', './icon-maskable-512.png',
  './apple-touch-icon.png', './favicon.svg', './favicon.ico', './favicon-32.png', './favicon-16.png'];
const NETWORK_TIMEOUT_MS = 4000;

// cache: 'reload' — мимо HTTP-кэша GitHub Pages (10 минут), иначе новая версия
// могла бы запомнить старый index.html.
const fresh = (url) => new Request(url, { cache: 'reload' });
// cache: 'no-cache' — спросить сервер, не изменился ли файл: без этого сразу после
// выпуска открывалась бы и попадала в офлайн-копию прежняя страница.
const checked = (url) => new Request(url, { cache: 'no-cache' });

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(SHELL.map(fresh));
    // Значки не обязательны: их пропажа не должна отменять офлайн.
    await Promise.allSettled(ICONS.map((url) => cache.add(fresh(url))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith('radar-v1-') && key !== CACHE_VERSION)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

// Сначала сеть, но не дольше NETWORK_TIMEOUT_MS: при «палочка есть, интернета нет»
// показываем сохранённую копию. Ответ сети в любом случае обновляет копию — в том числе
// если её стёр Service Worker соседней версии (v0.1 при обновлении чистит весь кэш сайта).
function networkFirst(event, key, request) {
  const network = (async () => {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_VERSION);
      await cache.put(key, response.clone());
    }
    return response;
  })();
  event.waitUntil(network.catch(() => {}));

  event.respondWith((async () => {
    const cached = async () => (await caches.open(CACHE_VERSION)).match(key);
    const timeout = new Promise((resolve) => { setTimeout(resolve, NETWORK_TIMEOUT_MS); });
    try {
      const first = await Promise.race([network, timeout.then(cached)]);
      if (first && first.ok) return first;
      return (await cached()) || (await network);
    } catch {
      return (await cached()) || Response.error();
    }
  })());
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    networkFirst(event, './index.html', checked(request.url));
    return;
  }
  if (url.pathname.endsWith('/cards.js')) {
    networkFirst(event, './cards.js', checked('./cards.js'));
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) event.waitUntil(cache.put(request, response.clone()));
    return response;
  })());
});
