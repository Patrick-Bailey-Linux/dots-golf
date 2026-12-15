const prefix = 'dots-golf-play-';
const version = prefix + '1a8fe6a4040691e3';
const files = ["./", "./_expo/static/js/web/AppEntry-68f99e804e48a424ec42aad2c6c1a73e.js", "./assets/assets/icon.1fbfb854555dd4e22f25260f86a595b7.png", "./assets/dots-android.cb89dd7592071a3eb8723ea98e7fd099.png", "./icon.png", "./index.html", "./manifest.webmanifest"].map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version);
  await cache.addAll(files.map(url => new Request(url, { cache: 'reload' })));
  if (!self.registration.active) await self.skipWaiting();
})()));
self.addEventListener('message', event => {
  if (event.data === 'apply-update') event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== version) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !files.includes(request.url)) return;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(request)) || fetch(request)));
});
