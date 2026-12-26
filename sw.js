// Retire the previous offline edition. New pages never register a worker.
// Only remove this scope's old Workbox precache; preserve the observing journal.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const scope = self.registration.scope
      const names = await caches.keys()
      await Promise.all(
        names
          .filter((n) => n.startsWith('workbox-precache-') && n.endsWith('-' + scope))
          .map((n) => caches.delete(n)),
      )
      await self.registration.unregister()
    })(),
  )
})
