const prefix = 'dots-golf-play-';
const version = prefix + '26c0641e820faa43';
const files = ["./", "./_expo/static/js/web/AppEntry-d41d4918b463ebfc84b02dc98a6388db.js", "./assets/assets/icon.fc318b9d71feea9f1ea9f5e1640dcad7.png", "./assets/dots-android.cb89dd7592071a3eb8723ea98e7fd099.png", "./icon.png", "./index.html", "./manifest.webmanifest"].map(path => new URL(path, self.registration.scope).href);
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version);
  await cache.addAll(files.map(url => new Request(url, { cache: 'reload' })));
  await self.skipWaiting();
})()));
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
