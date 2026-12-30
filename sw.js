/* CashFlow Budget Tracker — lightweight offline shell (network-first for HTML). */
const CACHE_NAME = 'cashflow-shell-v11';
const scopeUrl = self.registration.scope;
const INDEX_URL = new URL('index.html', scopeUrl).href;
const APP_SHELL = [
  scopeUrl,
  INDEX_URL,
  new URL('manifest.webmanifest', scopeUrl).href,
  new URL('icon-192.png', scopeUrl).href,
  new URL('icon-512.png', scopeUrl).href,
  new URL('apple-touch-icon.png', scopeUrl).href
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) { return cache.addAll(APP_SHELL); })
      .then(function() { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys()
      .then(function(keys) {
        return Promise.all(keys.map(function(key) {
          return key === CACHE_NAME ? null : caches.delete(key);
        }));
      })
      .then(function() { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const acceptsHtml = (request.headers.get('accept') || '').indexOf('text/html') !== -1;
  const isNavigation = request.mode === 'navigate' || acceptsHtml;

  if (isNavigation) {
    // Network-first for HTML so updates land immediately; fall back to the cached shell offline.
    // Only the app shell itself (index.html / scope root) is cached as the offline fallback —
    // other pages in scope (e.g. landing.html) must not overwrite it.
    const isAppShell = url.pathname === new URL(INDEX_URL).pathname || url.pathname === new URL(scopeUrl).pathname;
    event.respondWith(
      fetch(request)
        .then(function(response) {
          if (response && response.ok && isAppShell) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(function(cache) { cache.put(INDEX_URL, copy); });
          }
          return response;
        })
        .catch(function() {
          return caches.match(INDEX_URL).then(function(cached) {
            return cached || caches.match(scopeUrl);
          });
        })
    );
    return;
  }

  // Static assets: try network, cache the response, fall back to cache offline.
  event.respondWith(
    fetch(request)
      .then(function(response) {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function(cache) { cache.put(request, copy); });
        }
        return response;
      })
      .catch(function() {
        return caches.match(request).then(function(cached) {
          if (cached) return cached;
          if (request.destination === 'image') return caches.match(new URL('icon-192.png', scopeUrl).href);
          return Response.error();
        });
      })
  );
});
