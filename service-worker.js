const CACHE_NAME = 'arsa-admin-v1.0';

self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Skip Google Apps Script requests (biar selalu fresh)
  if (e.request.url.includes('script.google.com')) return;
  
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
