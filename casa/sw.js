// Tareas Casa se ha mudado a /tareascasa/: este service worker se borra solo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  self.registration.unregister()
    .then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate('https://quiquemoyaalbors-art.github.io/tareascasa/')))
));
