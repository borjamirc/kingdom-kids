// The game moved to /abuela-magica/. This replaces the old offline worker: it
// clears the old address's files, touches nothing of the new one, and retires.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    const cache = await caches.open(name);
    for (const req of await cache.keys()) if (new URL(req.url).pathname.startsWith('/kingdom-kids/')) await cache.delete(req);
  }
  await self.registration.unregister();
})()));
