
const cache = "lifeos-static-1b8bf7e722e5995c";
const assets = ["/","/assets/index-D9TvFiF8.css","/assets/react-Bm1MItZe.js","/assets/storage-C2f1wNtN.js","/assets/lunar-BMEgDwEB.js","/assets/charts-ChMfyfGt.js","/assets/index-98QshW1I.js","/assets/Finance-DPSy4F9B.js","/assets/Docs-BAZixoZK.js","/assets/chevron-down-BfsANtXZ.js","/index.html","/apple-touch-icon.png","/icon-192.png","/icon-512.png","/icon.svg","/landscape.svg","/lifeos.mobileconfig","/manifest.webmanifest"];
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