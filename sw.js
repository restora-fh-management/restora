const CACHE = 'restora-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// አፑ ራሱ ከስልኩ ይከፈታል፤ ዳታ (Supabase) ግን ሁልጊዜ ከኢንተርኔት
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && u.hostname !== 'cdn.jsdelivr.net')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const old = await c.match(e.request);
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!old) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    if (u.origin !== location.origin) return old;
    // ገጹ፦ አዲሱን ለ3 ሰከንድ ጠብቅ፣ ከዘገየ የተቀመጠውን አሳይ
    return Promise.race([fresh.then(r => r.ok ? r : old, () => old), new Promise(ok => setTimeout(() => ok(old), 3000))]);
  }));
});
self.addEventListener('push', e => {
  const n = e.data ? e.data.json() : {title: 'RESTORA FH', body: ''};
  e.waitUntil(self.registration.showNotification(n.title, {body: n.body, tag: n.id, icon: 'icon-192.png', badge: 'badge.png', vibrate: [300, 150, 300]}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window'}).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
