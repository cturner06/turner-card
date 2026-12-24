/* Digital Card phone alerts. Keeps no copy of any page, so an update to the app always shows right away. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try{ d = e.data.json(); }catch{}
  e.waitUntil(self.registration.showNotification(d.title || 'Digital Card', {body: d.body || '', icon: 'image/icon-192.png', data: {go: d.go || 'today'}}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const go = String(e.notification.data && e.notification.data.go || 'today');
  e.waitUntil(self.clients.matchAll({type:'window', includeUncontrolled:true}).then(async list => {
    const w = list.find(c => new URL(c.url).pathname === '/' && !/[?&]u=/.test(c.url));
    if(w){ await w.focus(); w.postMessage({go}); } else await self.clients.openWindow('/?go=' + encodeURIComponent(go));
  }));
});
