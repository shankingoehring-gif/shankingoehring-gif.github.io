
const cache = "lifeos-static-6afda3ad717ae01d";
const assets = ["/","/assets/index-D9TvFiF8.css","/assets/react-Bm1MItZe.js","/assets/storage-C2f1wNtN.js","/assets/lunar-BMEgDwEB.js","/assets/charts-ChMfyfGt.js","/assets/index-sloMWu2k.js","/assets/Finance-BPsiyW9p.js","/assets/Docs-B2XKWjb-.js","/assets/chevron-down-DWJzRZzn.js","/index.html","/apple-touch-icon.png","/icon-192.png","/icon-512.png","/icon.svg","/landscape.svg","/lifeos.mobileconfig","/manifest.webmanifest"];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cache).then(store => store.addAll(assets)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(
    names.filter(name => name.startsWith('lifeos-static-') && name !== cache).map(name => caches.delete(name))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const fromBuild = path => caches.open(cache).then(store => store.match(path, {ignoreVary: true}));
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => fromBuild('/index.html')));
  } else if (!url.search && assets.includes(url.pathname)) {
    event.respondWith(fromBuild(url.pathname).then(hit => hit || fetch(request)));
  }
});
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data ? event.data.text() : '' }; }
  const title = data.title || '拾光管家提醒';
  const options = {
    body: data.body || '有一条新的提醒',
    icon: data.icon || '/icon-192.png',
    badge: data.badge || '/icon-192.png',
    tag: data.tag || 'lifeos-reminder',
    renotify: true,
    data: { url: data.url || '/' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = event.notification.data && event.notification.data.url || '/';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const existing = list.find(client => 'focus' in client);
    return existing ? existing.focus() : clients.openWindow(target);
  }));
});