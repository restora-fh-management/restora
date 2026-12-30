self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
self.addEventListener('push', e => {
  const n = e.data ? e.data.json() : {title: 'RESTORA FH', body: ''};
  e.waitUntil(self.registration.showNotification(n.title, {body: n.body, tag: n.id, icon: 'icon-192.png', vibrate: [300, 150, 300]}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window'}).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
