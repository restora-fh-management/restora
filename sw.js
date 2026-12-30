// ሁልጊዜ ከኢንተርኔት ያመጣል፤ ኢንተርኔት ከሌለ የተቀመጠውን ገጽ ያሳያል
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open('restora').then(c => c.put('page', copy)); }
    return res;
  }).catch(() => caches.match('page')));
});
