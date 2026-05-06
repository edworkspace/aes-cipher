/* ─────────────────────────────────────────────────────────
   AES Cipher — Service Worker
   Strategy: Cache-first for app shell, network-first for fonts
   ───────────────────────────────────────────────────────── */

const CACHE_NAME = 'aes-cipher-v1';

// All resources that make the app work offline
const APP_SHELL = [
  '/aes-cipher/',
  '/aes-cipher/index.html',
  '/aes-cipher/manifest.json',
  '/aes-cipher/icons/icon-192.png',
  '/aes-cipher/icons/icon-512.png',
];

// Google Fonts & Material Icons — cache on first fetch
const FONT_ORIGINS = [
  'https://fonts.googleapis.com',
  'https://fonts.gstatic.com',
];

// ── Install: pre-cache app shell ──────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

// ── Activate: clear old caches ────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// ── Fetch: cache-first for app shell, stale-while-revalidate for fonts ──
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Fonts: cache-first with network fallback (they never change)
  if (FONT_ORIGINS.some(o => url.origin === new URL(o).origin)) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        });
      })
    );
    return;
  }

  // App shell: cache-first
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        });
      })
    );
  }
});
